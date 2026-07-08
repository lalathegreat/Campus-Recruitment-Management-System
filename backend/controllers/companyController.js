const pool = require('../config/db');
const aiEngine = require('../utils/aiEngine');

// Create a new job opening
exports.postJob = async (req, res, next) => {
  const { title, description, requirements, skillsRequired, location, salaryPackage, jobType, hiringDriveId } = req.body;
  const companyId = req.user.companyId;

  if (!title || !description || !salaryPackage) {
    return res.status(400).json({ success: false, message: 'Please provide job title, description, and salaryPackage.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO jobs (company_id, title, description, requirements, skills_required, location, salary_package, job_type, hiring_drive_id, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Open')`,
      [companyId, title, description, requirements, skillsRequired, location, salaryPackage, jobType || 'Full-time', hiringDriveId || null]
    );

    res.status(201).json({
      success: true,
      message: 'Job posting created successfully.',
      jobId: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

// Retrieve jobs posted by this company
exports.getCompanyJobs = async (req, res, next) => {
  const companyId = req.user.companyId;

  try {
    const [jobs] = await pool.execute(
      'SELECT j.*, d.name AS drive_name FROM jobs j LEFT JOIN placement_drives d ON j.hiring_drive_id = d.id WHERE j.company_id = ? ORDER BY j.created_at DESC',
      [companyId]
    );
    res.status(200).json({ success: true, jobs });
  } catch (err) {
    next(err);
  }
};

// Retrieve all students who applied to this company's jobs
exports.getApplicants = async (req, res, next) => {
  const companyId = req.user.companyId;

  try {
    const [applicants] = await pool.execute(
      `SELECT a.id AS application_id, a.status AS application_status, a.applied_at, 
              j.id AS job_id, j.title AS job_title, 
              s.id AS student_id, s.registration_number, s.cgpa, s.branch, s.batch_year, s.resume_url, 
              u.full_name, u.email 
       FROM applications a 
       JOIN jobs j ON a.job_id = j.id 
       JOIN students s ON a.student_id = s.id 
       JOIN users u ON s.user_id = u.id 
       WHERE j.company_id = ? 
       ORDER BY a.applied_at DESC`,
      [companyId]
    );

    res.status(200).json({ success: true, applicants });
  } catch (err) {
    next(err);
  }
};

// Update Application Status (using database stored procedure)
exports.updateApplicationStatus = async (req, res, next) => {
  const { applicationId, status } = req.body;
  const changerId = req.user.id;

  try {
    // CALL sp_update_application_status (application_id, status, changer_id)
    await pool.query('CALL sp_update_application_status(?, ?, ?)', [applicationId, status, changerId]);

    // Save transaction logs manually to log who made the change
    await pool.execute(
      'INSERT INTO activity_logs (user_id, action, entity_name, entity_id, description) VALUES (?, ?, ?, ?, ?)',
      [changerId, 'DECISION', 'applications', applicationId, `Application ID: ${applicationId} status marked as: ${status}`]
    );

    res.status(200).json({ success: true, message: `Application status updated to ${status}.` });
  } catch (err) {
    next(err);
  }
};

// Schedule an Interview
exports.scheduleInterview = async (req, res, next) => {
  const { applicationId, interviewType, scheduledAt, durationMinutes, locationLink } = req.body;
  const recruiterId = req.user.recruiterId;

  if (!applicationId || !interviewType || !scheduledAt) {
    return res.status(400).json({ success: false, message: 'Please provide applicationId, interviewType, and scheduledAt date.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO interviews (application_id, recruiter_id, interview_type, scheduled_at, duration_minutes, location_link, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'Scheduled')`,
      [applicationId, recruiterId, interviewType, scheduledAt, durationMinutes || 45, locationLink || 'Virtual']
    );

    // Call stored procedure to change status to 'Interviewing'
    await pool.query('CALL sp_update_application_status(?, ?, ?)', [applicationId, 'Interviewing', req.user.id]);

    res.status(201).json({
      success: true,
      message: 'Interview scheduled and applicant status changed to Interviewing.',
      interviewId: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

// Submit Feedback and Synthesize with AI
exports.submitFeedback = async (req, res, next) => {
  const { interviewId, rating, technicalFeedback, behavioralFeedback, recommendation } = req.body;

  if (!interviewId || !rating || !recommendation) {
    return res.status(400).json({ success: false, message: 'Please provide interviewId, rating, and recommendation.' });
  }

  try {
    // 1. Insert Feedback
    await pool.execute(
      `INSERT INTO interview_feedbacks (interview_id, rating, technical_feedback, behavioral_feedback, recommendation) 
       VALUES (?, ?, ?, ?, ?)`,
      [interviewId, rating, technicalFeedback, behavioralFeedback, recommendation]
    );

    // 2. Update Interview status
    await pool.execute('UPDATE interviews SET status = \'Completed\' WHERE id = ?', [interviewId]);

    // 3. Generate AI response synthesis
    const aiFeedback = await aiEngine.getInterviewFeedback(rating, technicalFeedback, behavioralFeedback);

    // 4. Fetch student_id to save evaluation log
    const [info] = await pool.execute(
      `SELECT a.student_id, a.id AS application_id 
       FROM interviews i 
       JOIN applications a ON i.application_id = a.id 
       WHERE i.id = ?`,
      [interviewId]
    );

    if (info.length > 0) {
      const studentId = info[0].student_id;
      const appId = info[0].application_id;

      await pool.execute(
        `INSERT INTO ai_feedbacks (student_id, type, prompt, raw_response) 
         VALUES (?, 'InterviewPrep', ?, ?)`,
        [
          studentId,
          `Technical: ${technicalFeedback}, Behavioral: ${behavioralFeedback}`,
          JSON.stringify(aiFeedback)
        ]
      );

      // Auto update application status based on hiring recommendations
      if (recommendation === 'Hire') {
        await pool.query('CALL sp_update_application_status(?, ?, ?)', [appId, 'Shortlisted', req.user.id]);
      } else if (recommendation === 'No-Hire') {
        await pool.query('CALL sp_update_application_status(?, ?, ?)', [appId, 'Rejected', req.user.id]);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Feedback submitted and AI suggestions synthesized.',
      aiFeedback
    });
  } catch (err) {
    next(err);
  }
};

// Generate Offer Letter
exports.generateOffer = async (req, res, next) => {
  const { applicationId, joiningDate, CTC } = req.body;

  if (!applicationId || !joiningDate || !CTC) {
    return res.status(400).json({ success: false, message: 'Please provide applicationId, joiningDate, and CTC.' });
  }

  const fileUrl = `/uploads/docs/offer-letter-${applicationId}-${Date.now()}.pdf`;

  try {
    await pool.execute(
      `INSERT INTO offer_letters (application_id, file_url, joining_date, CTC, status) 
       VALUES (?, ?, ?, ?, 'Generated')`,
      [applicationId, fileUrl, joiningDate, CTC]
    );

    // Update status to 'Offered'
    await pool.query('CALL sp_update_application_status(?, ?, ?)', [applicationId, 'Offered', req.user.id]);

    res.status(201).json({
      success: true,
      message: 'Offer letter issued successfully.',
      fileUrl
    });
  } catch (err) {
    next(err);
  }
};

// Get Dashboard Aggregations for Recruiter/Company HR
exports.getDashboardStats = async (req, res, next) => {
  const companyId = req.user.companyId;

  try {
    // 1. Total Jobs Open
    const [jobs] = await pool.execute('SELECT COUNT(*) AS count FROM jobs WHERE company_id = ? AND status = \'Open\'', [companyId]);
    
    // 2. Total Applicants
    const [apps] = await pool.execute(
      `SELECT COUNT(a.id) AS count 
       FROM applications a 
       JOIN jobs j ON a.job_id = j.id 
       WHERE j.company_id = ?`,
      [companyId]
    );

    // 3. Shortlisted count
    const [shortlisted] = await pool.execute(
      `SELECT COUNT(a.id) AS count 
       FROM applications a 
       JOIN jobs j ON a.job_id = j.id 
       WHERE j.company_id = ? AND a.status = 'Shortlisted'`,
      [companyId]
    );

    // 4. Interviews scheduled
    const [interviews] = await pool.execute(
      `SELECT COUNT(i.id) AS count 
       FROM interviews i
       JOIN recruiters r ON i.recruiter_id = r.id
       WHERE r.company_id = ? AND i.status = 'Scheduled'`,
      [companyId]
    );

    // 5. Aggregate Applications stats per Job (utilizing views)
    const [jobStats] = await pool.execute(
      'SELECT * FROM view_job_statistics WHERE company_name = (SELECT name FROM companies WHERE id = ?)',
      [companyId]
    );

    // 6. Recent interview slots
    const [recentInterviews] = await pool.execute(
      `SELECT i.*, u.full_name AS student_name, j.title AS job_title 
       FROM interviews i
       JOIN applications a ON i.application_id = a.id
       JOIN students s ON a.student_id = s.id
       JOIN users u ON s.user_id = u.id
       JOIN jobs j ON a.job_id = j.id
       WHERE j.company_id = ? 
       ORDER BY i.scheduled_at ASC LIMIT 5`,
      [companyId]
    );

    res.status(200).json({
      success: true,
      stats: {
        openJobs: jobs[0].count,
        totalApplicants: apps[0].count,
        shortlistedCount: shortlisted[0].count,
        pendingInterviews: interviews[0].count,
        jobPerformance: jobStats,
        upcomingInterviews: recentInterviews
      }
    });
  } catch (err) {
    next(err);
  }
};

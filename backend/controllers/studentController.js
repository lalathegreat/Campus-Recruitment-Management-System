const pool = require('../config/db');
const aiEngine = require('../utils/aiEngine');
const path = require('path');

// Update Student Profile URLs
exports.updateProfile = async (req, res, next) => {
  const { cgpa, branch, portfolioUrl, linkedinUrl } = req.body;
  const studentId = req.user.studentId;

  if (!studentId) {
    return res.status(400).json({ success: false, message: 'Student profile not found.' });
  }

  try {
    await pool.execute(
      `UPDATE students 
       SET cgpa = COALESCE(?, cgpa), 
           branch = COALESCE(?, branch), 
           portfolio_url = COALESCE(?, portfolio_url), 
           linkedin_url = COALESCE(?, linkedin_url) 
       WHERE id = ?`,
      [cgpa, branch, portfolioUrl, linkedinUrl, studentId]
    );

    res.status(200).json({ success: true, message: 'Profile updated successfully.' });
  } catch (err) {
    next(err);
  }
};

// Add Education detail
exports.addEducation = async (req, res, next) => {
  const { level, institution, boardUniversity, passingYear, percentageCgpa } = req.body;
  const studentId = req.user.studentId;

  try {
    await pool.execute(
      `INSERT INTO education_details (student_id, level, institution, board_university, passing_year, percentage_cgpa) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [studentId, level, institution, boardUniversity, passingYear, percentageCgpa]
    );
    res.status(201).json({ success: true, message: 'Education details added.' });
  } catch (err) {
    next(err);
  }
};

// Add Student Skill
exports.addSkill = async (req, res, next) => {
  const { skillName, proficiencyLevel } = req.body;
  const studentId = req.user.studentId;

  try {
    await pool.execute(
      `INSERT INTO student_skills (student_id, skill_name, proficiency_level) 
       VALUES (?, ?, ?) 
       ON DUPLICATE KEY UPDATE proficiency_level = VALUES(proficiency_level)`,
      [studentId, skillName, proficiencyLevel]
    );
    res.status(201).json({ success: true, message: 'Skill registered successfully.' });
  } catch (err) {
    next(err);
  }
};

// Add Project details
exports.addProject = async (req, res, next) => {
  const { title, description, technologies, projectLink } = req.body;
  const studentId = req.user.studentId;

  try {
    await pool.execute(
      `INSERT INTO student_projects (student_id, title, description, technologies, project_link) 
       VALUES (?, ?, ?, ?, ?)`,
      [studentId, title, description, technologies, projectLink]
    );
    res.status(201).json({ success: true, message: 'Project added successfully.' });
  } catch (err) {
    next(err);
  }
};

// Add Certificate details
exports.addCertificate = async (req, res, next) => {
  const { title, issuingOrganization, issueDate, expiryDate } = req.body;
  const studentId = req.user.studentId;
  const certificateUrl = req.file ? `/uploads/certs/${req.file.filename}` : null;

  try {
    await pool.execute(
      `INSERT INTO student_certificates (student_id, title, issuing_organization, issue_date, expiry_date, certificate_url) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [studentId, title, issuingOrganization, issueDate || null, expiryDate || null, certificateUrl]
    );
    res.status(201).json({ success: true, message: 'Certificate uploaded successfully.' });
  } catch (err) {
    next(err);
  }
};

// Upload Resume & Trigger AI ATS Analysis
exports.uploadResume = async (req, res, next) => {
  const studentId = req.user.studentId;

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Please upload a PDF resume.' });
  }

  const resumeUrl = `/uploads/resumes/${req.file.filename}`;

  try {
    // 1. Fetch Student Skills to seed in prompt
    const [skills] = await pool.execute('SELECT skill_name FROM student_skills WHERE student_id = ?', [studentId]);
    const skillList = skills.map(s => s.skill_name);

    // 2. Fetch a baseline job description or mock description for parsing
    // In production, we evaluate matching based on target positions
    const [jobs] = await pool.execute(
      `SELECT description, title, requirements FROM jobs WHERE status = 'Open' ORDER BY id DESC LIMIT 1`
    );
    
    let jobDesc = 'Software Developer with skills in Full-Stack web engineering, databases, APIs, scaling systems.';
    if (jobs.length > 0) {
      jobDesc = `${jobs[0].title}: ${jobs[0].description} Requirements: ${jobs[0].requirements}`;
    }

    // Mock PDF content reading for simulation (normally read via pdf-parse)
    const simulatedResumeText = `
      Name: ${req.user.fullName}
      Email: ${req.user.email}
      Skills listed: ${skillList.join(', ')}
      Objective: Seeking an engineering role to build robust React and Node web solutions.
      Projects: E-Commerce store, analytics dashboards.
      Education: Undergraduate, State University.
    `;

    // 3. Run AI Resume analyzer
    const analysis = await aiEngine.analyzeResume(simulatedResumeText, jobDesc, skillList);

    // 4. Save to Database
    await pool.execute(
      `UPDATE students SET resume_url = ? WHERE id = ?`,
      [resumeUrl, studentId]
    );

    await pool.execute(
      `INSERT INTO resume_scores (student_id, resume_url, ats_score, feedback, key_skills_found, missing_skills) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        studentId, 
        resumeUrl, 
        analysis.atsScore, 
        analysis.feedback, 
        (analysis.keySkillsFound || []).join(', '), 
        (analysis.missingSkills || []).join(', ')
      ]
    );

    res.status(200).json({
      success: true,
      message: 'Resume uploaded and analyzed successfully.',
      resumeUrl,
      analysis
    });
  } catch (err) {
    next(err);
  }
};

// Apply to a Job opening
exports.applyToJob = async (req, res, next) => {
  const { jobId } = req.body;
  const studentId = req.user.studentId;

  if (!studentId) {
    return res.status(403).json({ success: false, message: 'Only students can apply to jobs.' });
  }

  try {
    // Check verification status
    const [students] = await pool.execute('SELECT verification_status, status FROM students WHERE id = ?', [studentId]);
    if (students.length === 0 || students[0].verification_status !== 'Approved') {
      return res.status(403).json({
        success: false,
        message: 'Your profile must be approved by the Placement Officer before applying to jobs.'
      });
    }

    // Apply
    await pool.execute(
      'INSERT INTO applications (job_id, student_id, status) VALUES (?, ?, ?)',
      [jobId, studentId, 'Applied']
    );

    // Log Activity
    await pool.execute(
      'INSERT INTO activity_logs (user_id, action, entity_name, entity_id, description) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'APPLY', 'jobs', jobId, `Student applied to job ID: ${jobId}`]
    );

    res.status(201).json({ success: true, message: 'Application submitted successfully.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: 'You have already applied for this job.' });
    }
    next(err);
  }
};

// Retrieve applications and status
exports.getApplications = async (req, res, next) => {
  const studentId = req.user.studentId;

  try {
    const [apps] = await pool.execute(
      `SELECT a.*, j.title AS job_title, j.salary_package, j.location, c.name AS company_name, c.logo_url 
       FROM applications a 
       JOIN jobs j ON a.job_id = j.id 
       JOIN companies c ON j.company_id = c.id 
       WHERE a.student_id = ? 
       ORDER BY a.applied_at DESC`,
      [studentId]
    );

    res.status(200).json({ success: true, applications: apps });
  } catch (err) {
    next(err);
  }
};

// Get Dashboard Aggregations for Student
exports.getDashboardStats = async (req, res, next) => {
  const studentId = req.user.studentId;

  try {
    // Total applications
    const [apps] = await pool.execute('SELECT COUNT(*) AS count FROM applications WHERE student_id = ?', [studentId]);
    
    // Scheduled Interviews
    const [interviews] = await pool.execute(
      `SELECT i.*, j.title AS job_title, c.name AS company_name 
       FROM interviews i
       JOIN applications a ON i.application_id = a.id
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       WHERE a.student_id = ? AND i.status = 'Scheduled' 
       ORDER BY i.scheduled_at ASC`,
      [studentId]
    );

    // Offers List
    const [offers] = await pool.execute(
      `SELECT o.*, j.title AS job_title, c.name AS company_name 
       FROM offer_letters o
       JOIN applications a ON o.application_id = a.id
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       WHERE a.student_id = ?`,
      [studentId]
    );

    // Notifications list
    const [notifs] = await pool.execute(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 5',
      [req.user.id]
    );

    // Resume score cache
    const [scores] = await pool.execute(
      'SELECT ats_score, feedback, key_skills_found, missing_skills, created_at FROM resume_scores WHERE student_id = ? ORDER BY created_at DESC LIMIT 1',
      [studentId]
    );

    // Timeline actions (Combination of applications and notices)
    const [timeline] = await pool.execute(
      `SELECT 'Application' AS type, a.applied_at AS action_date, CONCAT('Applied to ', j.title, ' at ', c.name) AS detail
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       WHERE a.student_id = ?
       UNION ALL
       SELECT 'Interview' AS type, i.scheduled_at AS action_date, CONCAT(i.interview_type, ' Interview with ', c.name) AS detail
       FROM interviews i
       JOIN applications a ON i.application_id = a.id
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       WHERE a.student_id = ?
       ORDER BY action_date DESC LIMIT 10`,
      [studentId, studentId]
    );

    res.status(200).json({
      success: true,
      stats: {
        totalApplications: apps[0].count,
        scheduledInterviews: interviews,
        offers,
        recentNotifications: notifs,
        resumeAnalysis: scores[0] || null,
        timeline
      }
    });
  } catch (err) {
    next(err);
  }
};

// Skill Gap Engine
exports.getSkillGap = async (req, res, next) => {
  const studentId = req.user.studentId;
  const { jobId } = req.query;

  try {
    const [skills] = await pool.execute('SELECT skill_name FROM student_skills WHERE student_id = ?', [studentId]);
    const studentSkillList = skills.map(s => s.skill_name);

    const [jobs] = await pool.execute('SELECT title, skills_required FROM jobs WHERE id = ?', [jobId]);
    if (jobs.length === 0) {
      return res.status(404).json({ success: false, message: 'Job not found.' });
    }

    const gapReport = await aiEngine.getSkillGapAnalysis(
      studentSkillList,
      jobs[0].title,
      jobs[0].skills_required
    );

    res.status(200).json({ success: true, gapReport });
  } catch (err) {
    next(err);
  }
};

const pool = require('../config/db');

// Approve/Reject Company
exports.approveCompany = async (req, res, next) => {
  const { companyId, approvalStatus } = req.body; // Approved / Rejected

  try {
    await pool.execute(
      'UPDATE companies SET approval_status = ? WHERE id = ?',
      [approvalStatus, companyId]
    );

    await pool.execute(
      'INSERT INTO activity_logs (user_id, action, entity_name, entity_id, description) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'APPROVE_COMPANY', 'companies', companyId, `Company ID ${companyId} registration marked: ${approvalStatus}`]
    );

    res.status(200).json({ success: true, message: `Company status updated to ${approvalStatus}.` });
  } catch (err) {
    next(err);
  }
};

// Approve/Reject Student Profile (TPO Verification)
exports.approveStudent = async (req, res, next) => {
  const { studentId, verificationStatus } = req.body; // Approved / Rejected

  try {
    await pool.execute(
      'UPDATE students SET verification_status = ? WHERE id = ?',
      [verificationStatus, studentId]
    );

    await pool.execute(
      'INSERT INTO activity_logs (user_id, action, entity_name, entity_id, description) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'APPROVE_STUDENT', 'students', studentId, `Student ID ${studentId} verification marked: ${verificationStatus}`]
    );

    // Notify Student
    const [student] = await pool.execute('SELECT user_id FROM students WHERE id = ?', [studentId]);
    if (student.length > 0) {
      await pool.execute(
        'INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)',
        [
          student[0].user_id,
          'Profile Verification Update',
          `Your academic profile verification status has been updated to: ${verificationStatus}`,
          'verification'
        ]
      );
    }

    res.status(200).json({ success: true, message: `Student verification updated to ${verificationStatus}.` });
  } catch (err) {
    next(err);
  }
};

// Create a Placement Drive
exports.createPlacementDrive = async (req, res, next) => {
  const { name, description, startDate, endDate, driveType } = req.body;

  if (!name || !startDate || !endDate) {
    return res.status(400).json({ success: false, message: 'Please provide drive name, start date, and end date.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO placement_drives (name, description, start_date, end_date, drive_type, status) 
       VALUES (?, ?, ?, ?, ?, 'Upcoming')`,
      [name, description, startDate, endDate, driveType || 'On-Campus']
    );

    res.status(201).json({
      success: true,
      message: 'Placement drive initialized successfully.',
      driveId: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

// Mark Student Attendance for a Drive
exports.markAttendance = async (req, res, next) => {
  const { studentId, placementDriveId, isPresent, date } = req.body;

  if (!studentId || !placementDriveId || !date) {
    return res.status(400).json({ success: false, message: 'Required arguments missing for attendance marking.' });
  }

  try {
    await pool.execute(
      `INSERT INTO attendance (student_id, placement_drive_id, is_present, date, marked_by) 
       VALUES (?, ?, ?, ?, ?) 
       ON DUPLICATE KEY UPDATE is_present = VALUES(is_present), marked_by = VALUES(marked_by)`,
      [studentId, placementDriveId, isPresent !== false, date, req.user.id]
    );

    res.status(201).json({ success: true, message: 'Attendance marked successfully.' });
  } catch (err) {
    next(err);
  }
};

// Post Announcements / Notices
exports.postNotice = async (req, res, next) => {
  const { title, content, targetAudience } = req.body;

  if (!title || !content) {
    return res.status(400).json({ success: false, message: 'Notice requires title and content.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO announcements (author_id, title, content, target_audience) 
       VALUES (?, ?, ?, ?)`,
      [req.user.id, title, content, targetAudience || 'All']
    );

    res.status(201).json({
      success: true,
      message: 'Notice announced successfully.',
      noticeId: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

// Get Dashboard Aggregations for Placement Officer
exports.getDashboardStats = async (req, res, next) => {
  try {
    // 1. Total drives
    const [drives] = await pool.execute('SELECT COUNT(*) AS count FROM placement_drives');

    // 2. Pending students verification
    const [pendingStudents] = await pool.execute(
      `SELECT s.id, s.registration_number, s.cgpa, s.branch, u.full_name 
       FROM students s JOIN users u ON s.user_id = u.id 
       WHERE s.verification_status = 'Pending'`
    );

    // 3. Pending companies verification
    const [pendingCompanies] = await pool.execute(
      'SELECT id, name, website, industry FROM companies WHERE approval_status = \'Pending\''
    );

    // 4. Placed vs Unplaced ratios
    const [statusCounts] = await pool.execute(
      'SELECT status, COUNT(*) AS count FROM students GROUP BY status'
    );

    // 5. Branch wise distributions (Aggregate query)
    const [branchStats] = await pool.execute(
      `SELECT branch, COUNT(*) AS total, 
              SUM(CASE WHEN status = 'Placed' OR status = 'Dream-Placed' THEN 1 ELSE 0 END) AS placed 
       FROM students GROUP BY branch`
    );

    res.status(200).json({
      success: true,
      stats: {
        totalDrives: drives[0].count,
        pendingStudents,
        pendingCompanies,
        placementStatusCounts: statusCounts,
        branchPlacementPerformance: branchStats
      }
    });
  } catch (err) {
    next(err);
  }
};

// Generate Analytical Reports utilizing WINDOW functions and pagination
exports.getAnalyticsReport = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    // Analytics query using window functions
    // Calculates ranking and totals dynamically across departments
    const query = `
      SELECT 
        student_id, full_name, email, registration_number, cgpa, branch, batch_year, placement_status,
        RANK() OVER (PARTITION BY branch ORDER BY cgpa DESC) AS branch_rank,
        DENSE_RANK() OVER (ORDER BY cgpa DESC) AS overall_rank,
        COUNT(*) OVER (PARTITION BY branch) AS branch_student_total,
        SUM(CASE WHEN placement_status = 'Placed' OR placement_status = 'Dream-Placed' THEN 1 ELSE 0 END) OVER (PARTITION BY branch) AS branch_placed_total
      FROM view_student_performance
      ORDER BY branch, branch_rank
      LIMIT ? OFFSET ?
    `;

    const [reportRows] = await pool.query(query, [limit, offset]);

    // Get total count for pagination metadata
    const [totalRows] = await pool.execute('SELECT COUNT(*) AS count FROM students');

    res.status(200).json({
      success: true,
      data: reportRows,
      pagination: {
        total: totalRows[0].count,
        page,
        limit,
        pages: Math.ceil(totalRows[0].count / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

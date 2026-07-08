const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
require('dotenv').config();

// Register a new user
exports.register = async (req, res, next) => {
  const { email, password, fullName, roleId, registrationNumber, cgpa, branch, batchYear, companyId, designation } = req.body;

  if (!email || !password || !fullName || !roleId) {
    return res.status(400).json({ success: false, message: 'Required fields missing: email, password, fullName, roleId' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    // Fetch Role Name to handle conditional profile inserts
    const [roles] = await pool.execute('SELECT name FROM roles WHERE id = ?', [roleId]);
    if (roles.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid role ID provided.' });
    }
    const roleName = roles[0].name;

    if (roleName === 'Student') {
      if (!registrationNumber || !cgpa || !branch || !batchYear) {
        return res.status(400).json({ success: false, message: 'Student registration requires registrationNumber, cgpa, branch, and batchYear' });
      }

      // Execute standard Stored Procedure Transaction
      // PROCEDURE sp_register_student_transaction (role_id, email, password_hash, full_name, reg_num, cgpa, branch, batch, OUT user_id)
      const [result] = await pool.query(
        'CALL sp_register_student_transaction(?, ?, ?, ?, ?, ?, ?, ?, @p_user_id)',
        [roleId, email, passwordHash, fullName, registrationNumber, cgpa, branch, batchYear]
      );
      
      const [[{ p_user_id }]] = await pool.query('SELECT @p_user_id AS p_user_id');

      // Create initial log
      await pool.execute(
        'INSERT INTO activity_logs (user_id, action, entity_name, entity_id, description) VALUES (?, ?, ?, ?, ?)',
        [p_user_id, 'REGISTER', 'users', p_user_id, `Student profile registered successfully for ${fullName}`]
      );

      return res.status(201).json({
        success: true,
        message: 'Student registered successfully.',
        userId: p_user_id
      });
    }

    // Handle Recruiter/Company HR / Placement Officer / Admin manually via standard transaction
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [userResult] = await conn.execute(
        'INSERT INTO users (role_id, email, password_hash, full_name) VALUES (?, ?, ?, ?)',
        [roleId, email, passwordHash, fullName]
      );
      const newUserId = userResult.insertId;

      if (roleName === 'Recruiter' || roleName === 'Company HR') {
        if (!companyId) {
          throw new Error('Recruiters must be linked to a companyId.');
        }
        await conn.execute(
          'INSERT INTO recruiters (user_id, company_id, designation, is_admin) VALUES (?, ?, ?, ?)',
          [newUserId, companyId, designation || 'HR Specialist', roleName === 'Company HR' ? 1 : 0]
        );
      } else if (roleName === 'Placement Officer') {
        await conn.execute(
          'INSERT INTO placement_officers (user_id, department) VALUES (?, ?)',
          [newUserId, branch || 'Administration']
        );
      }

      await conn.execute(
        'INSERT INTO activity_logs (user_id, action, entity_name, entity_id, description) VALUES (?, ?, ?, ?, ?)',
        [newUserId, 'REGISTER', 'users', newUserId, `User profile created for role: ${roleName}`]
      );

      await conn.commit();
      res.status(201).json({
        success: true,
        message: `${roleName} registered successfully.`,
        userId: newUserId
      });
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: 'Email or registration number already exists.' });
    }
    next(err);
  }
};

// Login user
exports.login = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password.' });
  }

  try {
    // Join roles to include the role name
    const [users] = await pool.execute(
      'SELECT u.*, r.name AS role_name FROM users u JOIN roles r ON u.role_id = r.id WHERE u.email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const user = users[0];

    if (!user.is_active) {
      return res.status(403).json({ success: false, message: 'Your account has been deactivated. Contact Admin.' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    // Get specific profile IDs
    let studentId = null;
    let companyId = null;
    let recruiterId = null;

    if (user.role_name === 'Student') {
      const [students] = await pool.execute('SELECT id FROM students WHERE user_id = ?', [user.id]);
      if (students.length > 0) studentId = students[0].id;
    } else if (user.role_name === 'Recruiter' || user.role_name === 'Company HR') {
      const [recruiters] = await pool.execute('SELECT id, company_id FROM recruiters WHERE user_id = ?', [user.id]);
      if (recruiters.length > 0) {
        recruiterId = recruiters[0].id;
        companyId = recruiters[0].company_id;
      }
    }

    // Sign JWT
    const token = jwt.sign(
      {
        id: user.id,
        roleId: user.role_id,
        roleName: user.role_name,
        email: user.email,
        fullName: user.full_name,
        studentId,
        companyId,
        recruiterId
      },
      process.env.JWT_SECRET || 'supersecretjwtkeytalentbridge12345',
      { expiresIn: '24h' }
    );

    // Activity Log
    await pool.execute(
      'INSERT INTO activity_logs (user_id, action, description) VALUES (?, ?, ?)',
      [user.id, 'LOGIN', `${user.full_name} logged in successfully.`]
    );

    res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.full_name,
        roleName: user.role_name,
        studentId,
        companyId,
        recruiterId
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get profile of currently logged in user
exports.getMe = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const roleName = req.user.roleName;

    let profileData = {};

    if (roleName === 'Student') {
      const [details] = await pool.execute(
        `SELECT s.*, u.email, u.full_name, u.is_active 
         FROM students s 
         JOIN users u ON s.user_id = u.id 
         WHERE s.user_id = ?`,
        [userId]
      );
      profileData = details[0] || {};
      
      if (profileData.id) {
        // Fetch academic segments
        const [education] = await pool.execute('SELECT * FROM education_details WHERE student_id = ?', [profileData.id]);
        const [skills] = await pool.execute('SELECT * FROM student_skills WHERE student_id = ?', [profileData.id]);
        const [projects] = await pool.execute('SELECT * FROM student_projects WHERE student_id = ?', [profileData.id]);
        const [certs] = await pool.execute('SELECT * FROM student_certificates WHERE student_id = ?', [profileData.id]);
        
        profileData.education = education;
        profileData.skills = skills;
        profileData.projects = projects;
        profileData.certificates = certs;
      }
    } else if (roleName === 'Recruiter' || roleName === 'Company HR') {
      const [details] = await pool.execute(
        `SELECT r.*, c.name AS company_name, c.website AS company_website, u.email, u.full_name 
         FROM recruiters r 
         JOIN companies c ON r.company_id = c.id 
         JOIN users u ON r.user_id = u.id 
         WHERE r.user_id = ?`,
        [userId]
      );
      profileData = details[0] || {};
    } else if (roleName === 'Placement Officer') {
      const [details] = await pool.execute(
        `SELECT p.*, u.email, u.full_name 
         FROM placement_officers p 
         JOIN users u ON p.user_id = u.id 
         WHERE p.user_id = ?`,
        [userId]
      );
      profileData = details[0] || {};
    } else {
      const [details] = await pool.execute('SELECT id, email, full_name FROM users WHERE id = ?', [userId]);
      profileData = details[0] || {};
    }

    res.status(200).json({
      success: true,
      profile: profileData
    });
  } catch (err) {
    next(err);
  }
};

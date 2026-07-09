const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const companyRoutes = require('./routes/companyRoutes');
const officerRoutes = require('./routes/officerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const messagesRoutes = require('./routes/messagesRoutes');


require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Body parser middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Public Endpoints
app.get('/api/public/jobs', async (req, res, next) => {
  try {
    const [jobs] = await pool.execute(
      `SELECT j.*, c.name AS company_name, c.logo_url 
       FROM jobs j 
       JOIN companies c ON j.company_id = c.id 
       WHERE j.status = 'Open' AND c.approval_status = 'Approved' 
       ORDER BY j.created_at DESC`
    );
    res.json({ success: true, jobs });
  } catch (err) {
    next(err);
  }
});

app.get('/api/public/companies', async (req, res, next) => {
  try {
    const [companies] = await pool.execute(
      `SELECT id, name FROM companies WHERE approval_status = 'Approved'`
    );
    res.json({ success: true, companies });
  } catch (err) {
    next(err);
  }
});

app.post('/api/public/companies', async (req, res, next) => {
  const { name, website, industry, description } = req.body;
  if (!name) {
    return res.status(400).json({ success: false, message: 'Company name is required.' });
  }
  try {
    const [result] = await pool.execute(
      `INSERT INTO companies (name, website, industry, description, approval_status) 
       VALUES (?, ?, ?, ?, 'Pending')`,
      [name, website, industry, description]
    );
    res.status(201).json({ 
      success: true, 
      message: 'Company submitted for approval by Placement Officer.', 
      companyId: result.insertId 
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: 'A company with this name already exists.' });
    }
    next(err);
  }
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/officer', officerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/messages', messagesRoutes);


// Root test route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'TalentBridge AI Placement API is running.' });
});

// Global Error Handler Middleware
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`Server executing live on http://localhost:${PORT}`);
});

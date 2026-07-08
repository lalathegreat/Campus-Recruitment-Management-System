<<<<<<< HEAD
# TalentBridge AI - AI Placement & Recruitment Platform

TalentBridge AI is a college placement and recruitment system that connects students, recruiters, company HR representatives, and placement officers. It features resume ATS analysis, skill gap tracking, and automated interview feedback synthesis.

---

## Technical Stack

- **Frontend**: React.js SPA (Vite), Chart.js (custom canvas wrappers), Vanilla CSS styling tokens.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL (Highly normalized up to 3NF, ~30 tables, triggers, views, transactions, stored procedures, indexing).
- **Authentication**: JWT (JSON Web Tokens).
- **File Upload**: Multer (secure PDF parser routing).
- **AI Integrations**: Gemini AI SDK with local rule-based heuristics fallback.

---

## Repository Structure

```
├── backend/
│   ├── config/             # DB connection pool configuration
│   ├── controllers/        # MVC Business logic controllers (Auth, Student, TPO, Recruiter, Admin)
│   ├── db/                 # SQL schemas and mock data seeding scripts
│   ├── middleware/         # Token validations, role guards, file upload filters, error handlers
│   ├── routes/             # REST endpoint route configurations
│   ├── uploads/            # PDFs file storage directory (resumes, certs, docs)
│   ├── utils/              # AI Gemini integration and parsing heuristics
│   ├── .env                # App configuration variables
│   ├── server.js           # Express main server engine
│   └── test_db.js          # DB integrity checks script
│
└── frontend/
    ├── src/
    │   ├── components/     # Shared Layout sidebar and navigation bars
    │   ├── context/        # Global Auth and APIs state provider
    │   ├── pages/          # Login, Register, Landing, Dashboards (Student, Recruiter, TPO, Admin)
    │   ├── App.jsx         # Routing grid
    │   ├── index.css       # Clean styling systems (variables, glassmorphic shapes, responsive tables)
    │   └── main.jsx        # SPA DOM bootstrapper
    └── package.json
```

---

## Database Architecture (MySQL 3NF)

The database matches standard 3NF schemas across **31 tables**. It supports transactional stored procedures, performance indexes, analytical reports, and audit logs.

### Analytical Features
1. **Views**: 
   - `view_student_performance`: aggregates average marks, total applications, and selected offer counts.
   - `view_job_statistics`: parses total applicants and selection ratios per opening.
2. **Triggers**: 
   - Automatically writes change histories to `audit_logs` table upon application status or user role updates.
3. **Stored Procedures**: 
   - `sp_register_student_transaction`: commits student registration in a single ACID transaction.
   - `sp_update_application_status`: updates state, generates in-app notifications, and flags student placement status.
4. **Indexes**: 
   - Speed up sorting on `students(cgpa)`, `jobs(salary_package)`, and application joins.

---

## AI Capability Strategy

The system utilizes a dual-engine architecture in `backend/utils/aiEngine.js`:
1. **Gemini API Integration**: Uses `gemini-1.5-flash` models to analyze uploaded resume syntax, score ATS, and synthesize behavioral/technical interview notes.
2. **Rule-Based Heuristic Parser Fallback**: Runs keyword comparison, skill match overlap, and mark-based metrics to score resume files and outline deficient skill gaps if no Gemini Key is supplied in `.env`.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL Server (v8.0+)

### Database Setup
1. Open your MySQL client and create the schema:
   ```sql
   CREATE DATABASE talentbridge_db;
   ```
2. Import the database schema:
   ```bash
   mysql -u root -p talentbridge_db < backend/db/schema.sql
   ```
3. Load the seed dataset:
   ```bash
   mysql -u root -p talentbridge_db < backend/db/seed.sql
   ```

### Backend Installation
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Configure your variables inside `.env`:
   ```env
   PORT=5000
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=talentbridge_db
   JWT_SECRET=supersecretjwtkeytalentbridge
   GEMINI_API_KEY=your_gemini_key_here
   ```
4. Run db connectivity check:
   ```bash
   node test_db.js
   ```
5. Start backend:
   ```bash
   npm run start
   ```

### Frontend Installation
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Boot the development client:
   ```bash
   npm run dev
   ```
4. Access the portal at `http://localhost:5173`.

---

## User Test Credentials (Seed Data)
- **Admin**: `admin@talentbridge.com` | `password123`
- **Placement Officer (TPO)**: `tpo@talentbridge.com` | `password123`
- **Company HR (Google)**: `hr@google.com` | `password123`
- **Recruiter (Microsoft)**: `recruiter@microsoft.com` | `password123`
- **Student (John Doe)**: `john.doe@talentbridge.com` | `password123`
=======
# Campus-Recruitment-Management-System
An enterprise AI-powered Placement &amp; Recruitment Platform built with React.js, Node.js, Express.js, and MySQL featuring student management, company recruitment, job openings, interviews, analytics, AI resume analysis, and intelligent hiring insights.
>>>>>>> bb3ecefd460888ec3259c47adf059c0d7e914c2d

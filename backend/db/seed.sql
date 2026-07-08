-- TalentBridge AI Seeding Script (MySQL)
USE talentbridge_db;

-- -------------------------------------------------------------
-- 1. SEED ROLES
-- -------------------------------------------------------------
INSERT INTO roles (id, name, description) VALUES
(1, 'Admin', 'Platform administrator with full control'),
(2, 'Placement Officer', 'TPO managing recruitment drives and student verification'),
(3, 'Company HR', 'Manage company account, billing and recruiters'),
(4, 'Recruiter', 'Post jobs, review applications and schedule interviews'),
(5, 'Student', 'Browse jobs, upload resumes and track applications')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- -------------------------------------------------------------
-- 2. SEED PERMISSIONS
-- -------------------------------------------------------------
INSERT INTO permissions (id, name, code, description) VALUES
(1, 'Manage Users', 'manage_users', 'Admin-level user management'),
(2, 'Approve Students', 'approve_students', 'Verify student profiles'),
(3, 'Approve Companies', 'approve_companies', 'Verify company registration'),
(4, 'Manage Drives', 'manage_drives', 'Create and modify placement drives'),
(5, 'Post Jobs', 'post_jobs', 'Create new job listings'),
(6, 'Review Applicants', 'review_applicants', 'View candidate details and change status'),
(7, 'Schedule Interviews', 'schedule_interviews', 'Organize interview schedules'),
(8, 'Mark Attendance', 'mark_attendance', 'TPO marking drive attendance'),
(9, 'View Logs', 'view_logs', 'View live system audit logs')
ON DUPLICATE KEY UPDATE code=VALUES(code);

-- -------------------------------------------------------------
-- 3. SEED ROLE-PERMISSIONS MAP
-- -------------------------------------------------------------
-- Admin: All permissions
INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7), (1, 8), (1, 9),
-- TPO: Student/Company approval, Drives, Attendance
(2, 2), (2, 3), (2, 4), (2, 8), (2, 9),
-- Company HR: Post jobs, Review Applicants, Schedule
(3, 5), (3, 6), (3, 7),
-- Recruiter: Review Applicants, Schedule
(4, 6), (4, 7);

-- -------------------------------------------------------------
-- 4. SEED USERS (Passwords hashed via bcrypt for test credentials, e.g., 'password123')
-- Admin: admin@talentbridge.com
-- TPO: tpo@talentbridge.com
-- Recruiter: hr@google.com
-- Student: student1@talentbridge.com
-- Student: student2@talentbridge.com
-- -------------------------------------------------------------
INSERT INTO users (id, role_id, email, password_hash, full_name, is_active) VALUES
(1, 1, 'admin@talentbridge.com', '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK', 'System Admin', 1),
(2, 2, 'tpo@talentbridge.com', '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK', 'Prof. Ramesh Sharma (TPO)', 1),
(3, 3, 'hr@google.com', '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK', 'Sarah Jenkins (Google HR)', 1),
(4, 4, 'recruiter@microsoft.com', '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK', 'Alex Mercer (Microsoft Recruiter)', 1),
(5, 5, 'john.doe@talentbridge.com', '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK', 'John Doe (UG)', 1),
(6, 5, 'jane.smith@talentbridge.com', '$2a$10$tZ2M9Ksz.ZkUfL52i.5T7eJtD2t0tT9w0Q5X08xGeqXN50d750VnK', 'Jane Smith (PG)', 1)
ON DUPLICATE KEY UPDATE email=VALUES(email);

-- -------------------------------------------------------------
-- 5. SEED COMPANIES
-- -------------------------------------------------------------
INSERT INTO companies (id, name, website, industry, description, approval_status) VALUES
(1, 'Google', 'https://google.com', 'Technology', 'Search engine and tech giant', 'Approved'),
(2, 'Microsoft', 'https://microsoft.com', 'Technology', 'Software, cloud and hardware firm', 'Approved'),
(3, 'Netflix', 'https://netflix.com', 'Entertainment', 'Streaming media provider', 'Pending')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Link Recruiters to Companies
INSERT INTO recruiters (id, user_id, company_id, designation, is_admin) VALUES
(1, 3, 1, 'Senior Talent Partner', 1),
(2, 4, 2, 'Technical Recruiter', 0)
ON DUPLICATE KEY UPDATE user_id=VALUES(user_id);

-- Seeding TPO Details
INSERT INTO placement_officers (id, user_id, department) VALUES
(1, 2, 'Computer Science & Engineering')
ON DUPLICATE KEY UPDATE user_id=VALUES(user_id);

-- -------------------------------------------------------------
-- 6. SEED STUDENTS
-- -------------------------------------------------------------
INSERT INTO students (id, user_id, registration_number, cgpa, branch, batch_year, status, verification_status, resume_url, portfolio_url, linkedin_url) VALUES
(1, 5, 'CS2023001', 8.75, 'Computer Science', 2027, 'Unplaced', 'Approved', '/uploads/resumes/john_doe_resume.pdf', 'https://johndoe.dev', 'https://linkedin.com/in/johndoe'),
(2, 6, 'CS2023002', 9.12, 'Information Technology', 2027, 'Unplaced', 'Approved', '/uploads/resumes/jane_smith_resume.pdf', 'https://janesmith.dev', 'https://linkedin.com/in/janesmith')
ON DUPLICATE KEY UPDATE registration_number=VALUES(registration_number);

-- -------------------------------------------------------------
-- 7. SEED EDUCATION DETAILS
-- -------------------------------------------------------------
INSERT INTO education_details (student_id, level, institution, board_university, passing_year, percentage_cgpa) VALUES
(1, '10th', 'St. Mary High School', 'CBSE', 2021, 92.00),
(1, '12th', 'St. Mary High School', 'CBSE', 2023, 89.50),
(1, 'UG', 'Institute of Engineering', 'State University', 2027, 8.75),
(2, '10th', 'Delhi Public School', 'CBSE', 2021, 95.00),
(2, '12th', 'Delhi Public School', 'CBSE', 2023, 94.20),
(2, 'UG', 'XYZ Tech College', 'State University', 2027, 9.12);

-- -------------------------------------------------------------
-- 8. SEED SKILLS
-- -------------------------------------------------------------
INSERT INTO student_skills (student_id, skill_name, proficiency_level) VALUES
(1, 'JavaScript', 'Advanced'),
(1, 'React', 'Advanced'),
(1, 'Node.js', 'Intermediate'),
(1, 'MySQL', 'Intermediate'),
(2, 'Python', 'Expert'),
(2, 'Machine Learning', 'Advanced'),
(2, 'SQL', 'Advanced')
ON DUPLICATE KEY UPDATE skill_name=VALUES(skill_name);

-- -------------------------------------------------------------
-- 9. SEED PROJECTS
-- -------------------------------------------------------------
INSERT INTO student_projects (student_id, title, description, technologies, project_link) VALUES
(1, 'E-Commerce App', 'Full stack shopping website with payments integrations', 'React, Node, Express, MySQL', 'https://github.com/john/shop'),
(2, 'Sales Predictor AI', 'Machine learning pipeline for predictive analytics', 'Python, Scikit-learn, Pandas', 'https://github.com/jane/predictor');

-- -------------------------------------------------------------
-- 10. SEED CERTIFICATES
-- -------------------------------------------------------------
INSERT INTO student_certificates (student_id, title, issuing_organization, issue_date, expiry_date, certificate_url) VALUES
(1, 'AWS Certified Cloud Practitioner', 'Amazon Web Services', '2025-01-10', '2028-01-10', '/uploads/certs/aws_cert.pdf'),
(2, 'Deep Learning Specialization', 'Coursera - DeepLearning.AI', '2025-03-15', NULL, '/uploads/certs/dl_specialization.pdf');

-- -------------------------------------------------------------
-- 11. SEED PLACEMENT DRIVES
-- -------------------------------------------------------------
INSERT INTO placement_drives (id, name, description, start_date, end_date, drive_type, status) VALUES
(1, 'Megacampus Placement Drive 2026', 'Annual general placement drive for final year graduates.', '2026-08-01', '2026-08-15', 'On-Campus', 'Upcoming'),
(2, 'Elite AI & Dev Recruitment Drive', 'Specialized hiring track for technology companies.', '2026-09-05', '2026-09-10', 'Pool-Drive', 'Upcoming')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- -------------------------------------------------------------
-- 12. SEED JOBS
-- -------------------------------------------------------------
INSERT INTO jobs (id, company_id, title, description, requirements, skills_required, location, salary_package, job_type, hiring_drive_id, status) VALUES
(1, 1, 'Software Engineer (L3)', 'Develop full stack web features and scalable APIs.', 'Strong proficiency in JS, database systems, and data structures.', 'JavaScript, React, Node.js, MySQL', 'Bangalore', 1800000.00, 'Full-time', 1, 'Open'),
(2, 2, 'Associate AI Engineer', 'Build and deploy machine learning models to production.', 'Experience with Python, data modeling, and neural networks.', 'Python, Machine Learning, SQL', 'Hyderabad', 2200000.00, 'Full-time', 2, 'Open'),
(3, 1, 'Frontend Development Intern', 'Create interactive responsive web client designs.', 'Proficiency with HTML, CSS, React components.', 'HTML, CSS, React', 'Remote', 600000.00, 'Internship', 1, 'Open')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- -------------------------------------------------------------
-- 13. SEED APPLICATIONS
-- -------------------------------------------------------------
INSERT INTO applications (id, job_id, student_id, status) VALUES
(1, 1, 1, 'Applied'),
(2, 2, 2, 'Applied')
ON DUPLICATE KEY UPDATE status=VALUES(status);

-- -------------------------------------------------------------
-- 14. SEED SETTINGS
-- -------------------------------------------------------------
INSERT INTO settings (key_name, value_data) VALUES
('college_name', 'National Institute of Engineering & Technology'),
('drive_registration_enabled', 'true'),
('ai_parsing_limit_per_day', '10')
ON DUPLICATE KEY UPDATE value_data=VALUES(value_data);

-- -------------------------------------------------------------
-- 15. SEED ANNOUNCEMENTS
-- -------------------------------------------------------------
INSERT INTO announcements (author_id, title, content, target_audience) VALUES
(2, 'Placement Drive Registration Open', 'Make sure to update your CGPA, projects, and resume PDF files before registering for the Megacampus Drive.', 'All'),
(2, 'Google Pre-Placement Talk', 'Google HR will hold an online meeting on August 2nd at 11 AM. Link will be emailed to eligible CS/IT candidates.', 'Unplaced');

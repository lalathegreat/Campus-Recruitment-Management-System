-- TalentBridge AI Schema Definition (MySQL)
-- Highly Normalized Up to 3NF

CREATE DATABASE IF NOT EXISTS talentbridge_db;
USE talentbridge_db;

-- -------------------------------------------------------------
-- 1. ROLES & PERMISSIONS
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS permissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id INT NOT NULL,
    permission_id INT NOT NULL,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 2. USERS & CORE ENTITIES
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role_id INT NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE IF NOT EXISTS companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    website VARCHAR(150),
    industry VARCHAR(100),
    description TEXT,
    logo_url VARCHAR(255),
    approval_status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    registration_number VARCHAR(50) NOT NULL UNIQUE,
    cgpa DECIMAL(4, 2) NOT NULL CHECK (cgpa >= 0.00 AND cgpa <= 10.00),
    branch VARCHAR(100) NOT NULL,
    batch_year INT NOT NULL,
    status ENUM('Unplaced', 'Placed', 'Dream-Placed') DEFAULT 'Unplaced',
    verification_status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    resume_url VARCHAR(255),
    portfolio_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recruiters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    company_id INT NOT NULL,
    designation VARCHAR(100),
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS placement_officers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 3. ACADEMIC & PROFILE DETAILS (1-to-many relationship tables)
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS education_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    level ENUM('10th', '12th', 'Diploma', 'UG', 'PG') NOT NULL,
    institution VARCHAR(150) NOT NULL,
    board_university VARCHAR(150),
    passing_year INT NOT NULL,
    percentage_cgpa DECIMAL(5, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS student_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    proficiency_level ENUM('Beginner', 'Intermediate', 'Advanced', 'Expert') DEFAULT 'Intermediate',
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    UNIQUE KEY uq_student_skill (student_id, skill_name)
);

CREATE TABLE IF NOT EXISTS student_projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    technologies VARCHAR(255),
    project_link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS student_certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    issuing_organization VARCHAR(150) NOT NULL,
    issue_date DATE,
    expiry_date DATE,
    certificate_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 4. JOBS & HIRING PIPELINE
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS placement_drives (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    drive_type ENUM('On-Campus', 'Off-Campus', 'Pool-Drive') DEFAULT 'On-Campus',
    status ENUM('Upcoming', 'Active', 'Completed', 'Cancelled') DEFAULT 'Upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,
    skills_required VARCHAR(255),
    location VARCHAR(100),
    salary_package DECIMAL(12, 2) NOT NULL, -- e.g., CTC in LPA/annual
    job_type ENUM('Full-time', 'Internship', 'Contract') DEFAULT 'Full-time',
    hiring_drive_id INT,
    status ENUM('Open', 'Closed', 'Draft') DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (hiring_drive_id) REFERENCES placement_drives(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    student_id INT NOT NULL,
    status ENUM('Applied', 'Shortlisted', 'Interviewing', 'Selected', 'Rejected', 'Offered') DEFAULT 'Applied',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    UNIQUE KEY uq_job_student (job_id, student_id)
);

CREATE TABLE IF NOT EXISTS interviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT NOT NULL,
    recruiter_id INT NOT NULL,
    interview_type ENUM('Technical', 'HR', 'Managerial', 'Group Discussion') NOT NULL,
    scheduled_at DATETIME NOT NULL,
    duration_minutes INT DEFAULT 45,
    location_link VARCHAR(255), -- Virtual link or Room No
    status ENUM('Scheduled', 'Completed', 'Cancelled', 'Rescheduled') DEFAULT 'Scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
    FOREIGN KEY (recruiter_id) REFERENCES recruiters(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS interview_feedbacks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    interview_id INT NOT NULL UNIQUE,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    technical_feedback TEXT,
    behavioral_feedback TEXT,
    recommendation ENUM('Hire', 'No-Hire', 'Hold') DEFAULT 'Hold',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (interview_id) REFERENCES interviews(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS offer_letters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT NOT NULL UNIQUE,
    file_url VARCHAR(255) NOT NULL,
    joining_date DATE,
    CTC DECIMAL(12, 2) NOT NULL,
    status ENUM('Generated', 'Accepted', 'Rejected') DEFAULT 'Generated',
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    responded_at TIMESTAMP NULL,
    FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 5. ATTENDANCE, DOCUMENTS & FEEDBACKS
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    placement_drive_id INT NOT NULL,
    is_present BOOLEAN DEFAULT TRUE,
    date DATE NOT NULL,
    marked_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (placement_drive_id) REFERENCES placement_drives(id) ON DELETE CASCADE,
    FOREIGN KEY (marked_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    file_url VARCHAR(255) NOT NULL,
    document_type ENUM('StudyMaterial', 'NoticeTemplate', 'RulesPolicy', 'Other') DEFAULT 'Other',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS company_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    student_id INT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    anonymous BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 6. SYSTEM UTILITIES
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    entity_name VARCHAR(50),
    entity_id INT,
    description TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS saved_jobs (
    user_id INT NOT NULL,
    job_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, job_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookmarks (
    user_id INT NOT NULL, -- Recruiter/TPO
    student_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, student_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 7. AI METRICS & DATA
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS ai_feedbacks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    type ENUM('ResumeAnalyzer', 'SkillGap', 'InterviewPrep', 'JobRecommender') NOT NULL,
    prompt TEXT NOT NULL,
    raw_response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS resume_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    resume_url VARCHAR(255) NOT NULL,
    ats_score INT CHECK (ats_score >= 0 AND ats_score <= 100),
    feedback TEXT,
    key_skills_found TEXT,
    missing_skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- 8. COMMUNICATIONS & SETTINGS
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    author_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    target_audience ENUM('All', 'UG', 'PG', 'Placed', 'Unplaced') DEFAULT 'All',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(100) NOT NULL UNIQUE,
    value_data TEXT,
    updated_by INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- -------------------------------------------------------------
-- 9. AUDIT LOGS (IMMUTABLE AUDIT LOGS FOR IMPORTANT ACTIONS)
-- -------------------------------------------------------------

CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    table_name VARCHAR(50) NOT NULL,
    action_type ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    old_values TEXT,
    new_values TEXT,
    changed_by INT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE SET NULL
);

-- -------------------------------------------------------------
-- 10. INDEXES FOR PERFORMANCE OPTIMIZATION
-- -------------------------------------------------------------

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_students_cgpa ON students(cgpa);
CREATE INDEX idx_jobs_salary ON jobs(salary_package);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_interviews_scheduled ON interviews(scheduled_at);
CREATE INDEX idx_messages_sender_receiver ON messages(sender_id, receiver_id);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);

-- -------------------------------------------------------------
-- 11. VIEWS FOR REPORTING & ANALYTICS
-- -------------------------------------------------------------

-- View: Combines user & academic details with aggregate application counts
CREATE OR REPLACE VIEW view_student_performance AS
SELECT 
    s.id AS student_id,
    u.full_name,
    u.email,
    s.registration_number,
    s.cgpa,
    s.branch,
    s.batch_year,
    s.status AS placement_status,
    s.verification_status,
    COUNT(a.id) AS total_applications,
    SUM(CASE WHEN a.status = 'Selected' OR a.status = 'Offered' THEN 1 ELSE 0 END) AS total_offers
FROM students s
JOIN users u ON s.user_id = u.id
LEFT JOIN applications a ON s.id = a.student_id
GROUP BY s.id, u.full_name, u.email, s.registration_number, s.cgpa, s.branch, s.batch_year, s.status, s.verification_status;

-- View: Aggregates applications status counts per job posting
CREATE OR REPLACE VIEW view_job_statistics AS
SELECT 
    j.id AS job_id,
    j.title AS job_title,
    c.name AS company_name,
    j.salary_package,
    j.status AS job_status,
    COUNT(a.id) AS total_applicants,
    SUM(CASE WHEN a.status = 'Shortlisted' THEN 1 ELSE 0 END) AS total_shortlisted,
    SUM(CASE WHEN a.status = 'Selected' OR a.status = 'Offered' THEN 1 ELSE 0 END) AS total_selected
FROM jobs j
JOIN companies c ON j.company_id = c.id
LEFT JOIN applications a ON j.id = a.job_id
GROUP BY j.id, j.title, c.name, j.salary_package, j.status;

-- -------------------------------------------------------------
-- 12. DATABASE TRIGGERS
-- -------------------------------------------------------------

DELIMITER //

-- Trigger to audit application changes
CREATE TRIGGER trg_after_application_update
AFTER UPDATE ON applications
FOR EACH ROW
BEGIN
    IF OLD.status <> NEW.status THEN
        INSERT INTO audit_logs (table_name, action_type, old_values, new_values, changed_by)
        VALUES (
            'applications', 
            'UPDATE', 
            CONCAT('{"id": ', OLD.id, ', "status": "', OLD.status, '"}'), 
            CONCAT('{"id": ', NEW.id, ', "status": "', NEW.status, '"}'),
            NULL -- Populated via app context where possible
        );
    END IF;
END //

-- Trigger to audit user status changes
CREATE TRIGGER trg_after_user_update
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    IF OLD.role_id <> NEW.role_id OR OLD.is_active <> NEW.is_active THEN
        INSERT INTO audit_logs (table_name, action_type, old_values, new_values, changed_by)
        VALUES (
            'users', 
            'UPDATE', 
            CONCAT('{"id": ', OLD.id, ', "role_id": ', OLD.role_id, ', "is_active": ', OLD.is_active, '}'), 
            CONCAT('{"id": ', NEW.id, ', "role_id": ', NEW.role_id, ', "is_active": ', NEW.is_active, '}'),
            NULL
        );
    END IF;
END //

DELIMITER ;

-- -------------------------------------------------------------
-- 13. STORED PROCEDURES
-- -------------------------------------------------------------

DELIMITER //

-- Transaction Stored Procedure to register a student correctly in both tables
CREATE PROCEDURE sp_register_student_transaction (
    IN p_role_id INT,
    IN p_email VARCHAR(100),
    IN p_password_hash VARCHAR(255),
    IN p_full_name VARCHAR(100),
    IN p_registration_number VARCHAR(50),
    IN p_cgpa DECIMAL(4,2),
    IN p_branch VARCHAR(100),
    IN p_batch_year INT,
    OUT p_user_id INT
)
BEGIN
    DECLARE exit handler for sqlexception
    BEGIN
        -- Rollback on error
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;
        -- Insert user record
        INSERT INTO users (role_id, email, password_hash, full_name)
        VALUES (p_role_id, p_email, p_password_hash, p_full_name);
        
        SET p_user_id = LAST_INSERT_ID();
        
        -- Insert student profile record
        INSERT INTO students (user_id, registration_number, cgpa, branch, batch_year)
        VALUES (p_user_id, p_registration_number, p_cgpa, p_branch, p_batch_year);
    COMMIT;
END //

-- Stored Procedure to update application status and fire sub-actions
CREATE PROCEDURE sp_update_application_status (
    IN p_application_id INT,
    IN p_status VARCHAR(50),
    IN p_changer_id INT
)
BEGIN
    DECLARE v_student_user_id INT;
    DECLARE v_job_title VARCHAR(150);
    DECLARE v_student_id INT;
    
    DECLARE exit handler for sqlexception
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;
    
    START TRANSACTION;
        -- Update state
        UPDATE applications 
        SET status = p_status 
        WHERE id = p_application_id;
        
        -- Fetch Student & Job Context Info
        SELECT s.user_id, j.title, s.id
        INTO v_student_user_id, v_job_title, v_student_id
        FROM applications a
        JOIN students s ON a.student_id = s.id
        JOIN jobs j ON a.job_id = j.id
        WHERE a.id = p_application_id;
        
        -- Insert notification for student
        INSERT INTO notifications (user_id, title, message, type)
        VALUES (
            v_student_user_id, 
            CONCAT('Application Update: ', v_job_title), 
            CONCAT('Your application status has been updated to: ', p_status), 
            'application'
        );
        
        -- If student is Selected/Offered, optionally trigger check/update on their placement status
        IF p_status = 'Selected' OR p_status = 'Offered' THEN
            UPDATE students 
            SET status = 'Placed' 
            WHERE id = v_student_id AND status = 'Unplaced';
        END IF;
    COMMIT;
END //

DELIMITER ;

const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Base student access only
const isStudent = [verifyToken, authorizeRoles('Student')];

router.put('/profile', isStudent, studentController.updateProfile);
router.post('/education', isStudent, studentController.addEducation);
router.post('/skill', isStudent, studentController.addSkill);
router.post('/project', isStudent, studentController.addProject);
router.post('/certificate', isStudent, upload.single('certificate'), studentController.addCertificate);

router.post('/resume', isStudent, upload.single('resume'), studentController.uploadResume);
router.post('/apply', isStudent, studentController.applyToJob);
router.get('/applications', isStudent, studentController.getApplications);
router.get('/dashboard', isStudent, studentController.getDashboardStats);
router.get('/skill-gap', isStudent, studentController.getSkillGap);

module.exports = router;

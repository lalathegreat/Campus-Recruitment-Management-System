const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

// Allow both Company HR and Recruiter
const isCompanyUser = [verifyToken, authorizeRoles('Company HR', 'Recruiter')];

router.post('/jobs', isCompanyUser, companyController.postJob);
router.get('/jobs', isCompanyUser, companyController.getCompanyJobs);
router.get('/applicants', isCompanyUser, companyController.getApplicants);
router.put('/applications/status', isCompanyUser, companyController.updateApplicationStatus);

router.post('/interviews', isCompanyUser, companyController.scheduleInterview);
router.post('/interviews/feedback', isCompanyUser, companyController.submitFeedback);
router.post('/offers', isCompanyUser, companyController.generateOffer);
router.get('/dashboard', isCompanyUser, companyController.getDashboardStats);

module.exports = router;

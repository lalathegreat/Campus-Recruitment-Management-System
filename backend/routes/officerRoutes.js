const express = require('express');
const router = express.Router();
const officerController = require('../controllers/officerController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

// Base TPO access
const isTPO = [verifyToken, authorizeRoles('Placement Officer')];

router.put('/companies/approve', isTPO, officerController.approveCompany);
router.put('/students/approve', isTPO, officerController.approveStudent);
router.post('/drives', isTPO, officerController.createPlacementDrive);
router.post('/attendance', isTPO, officerController.markAttendance);
router.post('/notices', isTPO, officerController.postNotice);
router.get('/dashboard', isTPO, officerController.getDashboardStats);
router.get('/reports', isTPO, officerController.getAnalyticsReport);

module.exports = router;

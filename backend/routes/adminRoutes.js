const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

// Allow Admin only
const isAdmin = [verifyToken, authorizeRoles('Admin')];

router.get('/users', isAdmin, adminController.getUsers);
router.put('/users/status', isAdmin, adminController.updateUserStatus);
router.get('/audit-logs', isAdmin, adminController.getAuditLogs);
router.get('/analytics', isAdmin, adminController.getPlatformAnalytics);

module.exports = router;

const express = require('express');
const router = express.Router();
const messagesController = require('../controllers/messagesController');
const { verifyToken } = require('../middleware/auth');

// Protect all messaging routes
router.use(verifyToken);

// Conversation list
router.get('/conversations', messagesController.getUserConversations);

// Messages in conversation
router.get('/conversation/:conversationId', messagesController.getConversationMessages);

// Create conversation
router.post('/conversation', messagesController.createConversation);

// Mark read
router.put('/conversation/:conversationId/read', messagesController.markAsRead);

module.exports = router;

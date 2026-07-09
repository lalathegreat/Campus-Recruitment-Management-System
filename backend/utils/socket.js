const socketIo = require('socket.io');
const pool = require('../config/db');

function initSocket(server) {
  const io = socketIo(server, {
    cors: {
      origin: '*', // Adjust to your frontend domain in production
      methods: ['GET', 'POST']
    }
  });

  // Track connected socket users mapping
  const activeSockets = new Map(); // userId -> socketId

  io.on('connection', (socket) => {
    console.log(`Socket client connected: ${socket.id}`);

    // 1. User Authenticated & Online Status set
    socket.on('user_online', async ({ userId }) => {
      if (!userId) return;
      activeSockets.set(userId, socket.id);
      socket.userId = userId;

      // Update online status in database
      try {
        await pool.query(
          `INSERT INTO online_status (user_id, is_online) 
           VALUES (?, TRUE) 
           ON DUPLICATE KEY UPDATE is_online = TRUE, last_seen = NOW()`,
          [userId]
        );
        // Broadcast presence
        io.emit('presence_change', { userId, isOnline: true });
      } catch (err) {
        console.error('Error updating presence:', err);
      }
    });

    // 2. Joining a Chat Conversation Room
    socket.on('join_room', ({ conversationId }) => {
      if (!conversationId) return;
      socket.join(`room_${conversationId}`);
      console.log(`User ${socket.userId} joined room_${conversationId}`);
    });

    // 3. Leaving a Chat Conversation Room
    socket.on('leave_room', ({ conversationId }) => {
      if (!conversationId) return;
      socket.leave(`room_${conversationId}`);
      console.log(`User ${socket.userId} left room_${conversationId}`);
    });

    // 4. Real-time Messaging
    socket.on('send_message', async ({ conversationId, senderId, text, attachments = [] }) => {
      try {
        // Insert message to DB
        const [msgResult] = await pool.query(
          `INSERT INTO chat_messages (conversation_id, sender_id, message_text) VALUES (?, ?, ?)`,
          [conversationId, senderId, text]
        );
        const newMsgId = msgResult.insertId;

        // Insert attachments if any
        const savedAttachments = [];
        for (const file of attachments) {
          const [attachResult] = await pool.query(
            `INSERT INTO chat_attachments (message_id, file_name, file_url, file_size, file_type) 
             VALUES (?, ?, ?, ?, ?)`,
            [newMsgId, file.name, file.url, file.size, file.type]
          );
          savedAttachments.push({
            id: attachResult.insertId,
            ...file
          });
        }

        // Prepare message payload
        const msgPayload = {
          id: newMsgId,
          conversationId,
          senderId,
          message_text: text,
          created_at: new Date(),
          attachments: savedAttachments
        };

        // Broadcast to conversation room members
        io.to(`room_${conversationId}`).emit('new_message', msgPayload);

        // Update conversation updated_at column
        await pool.query(`UPDATE conversations SET updated_at = NOW() WHERE id = ?`, [conversationId]);

      } catch (err) {
        console.error('Error handling message send:', err);
      }
    });

    // 5. Typing Indicator
    socket.on('typing_status', ({ conversationId, userId, isTyping }) => {
      socket.to(`room_${conversationId}`).emit('typing_status_changed', {
        conversationId,
        userId,
        isTyping
      });
    });

    // 6. User Disconnected
    socket.on('disconnect', async () => {
      console.log(`Socket client disconnected: ${socket.id}`);
      if (socket.userId) {
        activeSockets.delete(socket.userId);

        try {
          await pool.query(
            `UPDATE online_status SET is_online = FALSE, last_seen = NOW() WHERE user_id = ?`,
            [socket.userId]
          );
          // Broadcast presence change
          io.emit('presence_change', { userId: socket.userId, isOnline: false });
        } catch (err) {
          console.error('Error cleaning up user presence:', err);
        }
      }
    });
  });

  return io;
}

module.exports = { initSocket };

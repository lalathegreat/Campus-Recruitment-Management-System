const pool = require('../config/db');

// 1. Get List of Conversations for Logged-In User
exports.getUserConversations = async (req, res, next) => {
  const userId = req.user.id;

  try {
    const [conversations] = await pool.query(
      `SELECT 
        c.id AS conversation_id,
        c.name AS conversation_name,
        c.updated_at,
        cm_other.user_id AS other_user_id,
        u_other.full_name AS other_user_name,
        r.name AS other_user_role,
        os.is_online AS other_user_online,
        m.message_text AS last_message,
        m.created_at AS last_message_time,
        (
          SELECT COUNT(*) 
          FROM chat_messages cm 
          LEFT JOIN read_receipts rr ON rr.conversation_id = c.id AND rr.user_id = ?
          WHERE cm.conversation_id = c.id 
            AND cm.sender_id != ? 
            AND (rr.last_read_message_id IS NULL OR cm.id > rr.last_read_message_id)
        ) AS unread_count
       FROM conversations c
       JOIN conversation_members cm_self ON c.id = cm_self.conversation_id AND cm_self.user_id = ?
       JOIN conversation_members cm_other ON c.id = cm_other.conversation_id AND cm_other.user_id != ?
       JOIN users u_other ON cm_other.user_id = u_other.id
       JOIN roles r ON u_other.role_id = r.id
       LEFT JOIN online_status os ON cm_other.user_id = os.user_id
       LEFT JOIN chat_messages m ON m.id = (
         SELECT id FROM chat_messages 
         WHERE conversation_id = c.id 
         ORDER BY created_at DESC LIMIT 1
       )
       ORDER BY c.updated_at DESC`,
      [userId, userId, userId, userId]
    );

    res.status(200).json({ success: true, conversations });
  } catch (err) {
    next(err);
  }
};

// 2. Get Messages inside a Conversation
exports.getConversationMessages = async (req, res, next) => {
  const { conversationId } = req.params;

  try {
    const [messages] = await pool.query(
      `SELECT 
        m.id AS message_id,
        m.sender_id,
        m.message_text,
        m.created_at,
        a.file_name,
        a.file_url,
        a.file_size,
        a.file_type
       FROM chat_messages m
       LEFT JOIN chat_attachments a ON m.id = a.message_id
       WHERE m.conversation_id = ?
       ORDER BY m.created_at ASC`,
      [conversationId]
    );

    res.status(200).json({ success: true, messages });
  } catch (err) {
    next(err);
  }
};

// 3. Create a New Conversation between two users
exports.createConversation = async (req, res, next) => {
  const selfId = req.user.id;
  const { targetUserId } = req.body;

  if (!targetUserId) {
    return res.status(400).json({ success: false, message: 'Target user ID is required.' });
  }

  try {
    // Check if conversation already exists
    const [existing] = await pool.query(
      `SELECT c.id FROM conversations c
       JOIN conversation_members m1 ON c.id = m1.conversation_id AND m1.user_id = ?
       JOIN conversation_members m2 ON c.id = m2.conversation_id AND m2.user_id = ?`,
      [selfId, targetUserId]
    );

    if (existing.length > 0) {
      return res.status(200).json({ success: true, conversationId: existing[0].id, message: 'Conversation already exists.' });
    }

    // Insert conversation row
    const [convResult] = await pool.query(`INSERT INTO conversations () VALUES ()`);
    const newConvId = convResult.insertId;

    // Add members
    await pool.query(
      `INSERT INTO conversation_members (conversation_id, user_id) VALUES (?, ?), (?, ?)`,
      [newConvId, selfId, newConvId, targetUserId]
    );

    res.status(201).json({ success: true, conversationId: newConvId, message: 'Conversation created successfully.' });
  } catch (err) {
    next(err);
  }
};

// 4. Mark Messages as Read
exports.markAsRead = async (req, res, next) => {
  const userId = req.user.id;
  const { conversationId } = req.params;

  try {
    // Find last message in this conversation
    const [lastMsg] = await pool.query(
      `SELECT id FROM chat_messages 
       WHERE conversation_id = ? 
       ORDER BY created_at DESC LIMIT 1`,
      [conversationId]
    );

    if (lastMsg.length > 0) {
      await pool.query(
        `INSERT INTO read_receipts (conversation_id, user_id, last_read_message_id) 
         VALUES (?, ?, ?) 
         ON DUPLICATE KEY UPDATE last_read_message_id = VALUES(last_read_message_id)`,
        [conversationId, userId, lastMsg[0].id]
      );
    }

    res.status(200).json({ success: true, message: 'Conversation messages marked as read.' });
  } catch (err) {
    next(err);
  }
};

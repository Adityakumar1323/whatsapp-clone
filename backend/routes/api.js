// backend/routes/api.js
const express = require('express');
const router = express.Router();
const Message = require('../models/message');

// GET /api/conversations
router.get('/conversations', async (req, res) => {
  try {
    const conversations = await Message.find();
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching conversations' });
  }
});

// POST /api/messages
router.post('/messages', async (req, res) => {
    const { wa_id, name, from, text, timestamp } = req.body;

    try {
        let conversation = await Message.findOne({ wa_id });

        if (conversation) {
            conversation.messages.push({
                from,
                id: `local-${Date.now()}`,
                timestamp: timestamp.toString(),
                text: { body: text },
                type: 'text',
                status: 'sent'
            });
            await conversation.save();
        } else {
            conversation = await Message.create({
                wa_id,
                name,
                messages: [{
                    from,
                    id: `local-${Date.now()}`,
                    timestamp: timestamp.toString(),
                    text: { body: text },
                    type: 'text',
                    status: 'sent'
                }]
            });
        }
        res.status(201).json(conversation);
    } catch (error) {
        res.status(500).json({ message: 'Error sending message' });
    }
});

module.exports = router;

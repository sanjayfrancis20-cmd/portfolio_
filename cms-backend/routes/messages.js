const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/auth');

const prisma = new PrismaClient();

// POST /api/contact/messages - public
router.post('/messages', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const newMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        phone: phone || '',
        subject: subject || 'No Subject',
        message,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Message sent successfully.',
      data: newMessage,
    });
  } catch (err) {
    console.error('Save message error:', err);
    return res.status(500).json({ error: 'Failed to record message.' });
  }
});

// GET /api/contact/messages - admin
router.get('/messages', authMiddleware, async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return res.json(messages);
  } catch (err) {
    console.error('Fetch messages error:', err);
    return res.status(500).json({ error: 'Failed to retrieve messages.' });
  }
});

// PUT /api/contact/messages/:id/read - admin
router.put('/messages/:id/read', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { isRead } = req.body;

    const updated = await prisma.contactMessage.update({
      where: { id: parseInt(id) },
      data: { isRead: isRead === undefined ? true : !!isRead },
    });
    return res.json(updated);
  } catch (err) {
    console.error('Update read state error:', err);
    return res.status(500).json({ error: 'Failed to update message status.' });
  }
});

// DELETE /api/contact/messages/:id - admin
router.delete('/messages/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.contactMessage.delete({
      where: { id: parseInt(id) },
    });
    return res.json({ success: true, message: 'Message deleted successfully.' });
  } catch (err) {
    console.error('Delete message error:', err);
    return res.status(500).json({ error: 'Failed to delete message.' });
  }
});

module.exports = router;

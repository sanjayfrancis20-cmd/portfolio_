const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/auth');

const prisma = new PrismaClient();

// GET /api/rich-content - public
router.get('/', async (req, res) => {
  try {
    const docs = await prisma.richDocument.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json(docs);
  } catch (err) {
    console.error('Fetch rich docs error:', err);
    return res.status(500).json({ error: 'Failed to retrieve rich content documents.' });
  }
});

// GET /api/rich-content/:id - public
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await prisma.richDocument.findUnique({
      where: { id: parseInt(id) },
    });
    if (!doc) {
      return res.status(404).json({ error: 'Document not found.' });
    }
    return res.json(doc);
  } catch (err) {
    console.error('Fetch rich doc details error:', err);
    return res.status(500).json({ error: 'Failed to retrieve document details.' });
  }
});

// POST /api/rich-content - admin
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required.' });
    }

    const newDoc = await prisma.richDocument.create({
      data: {
        title,
        description: description || '',
        content,
      },
    });
    return res.status(201).json(newDoc);
  } catch (err) {
    console.error('Create rich doc error:', err);
    return res.status(500).json({ error: 'Failed to create document.' });
  }
});

// PUT /api/rich-content/:id - admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required.' });
    }

    const updatedDoc = await prisma.richDocument.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description: description || '',
        content,
      },
    });
    return res.json(updatedDoc);
  } catch (err) {
    console.error('Update rich doc error:', err);
    return res.status(500).json({ error: 'Failed to update document.' });
  }
});

// DELETE /api/rich-content/:id - admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.richDocument.delete({
      where: { id: parseInt(id) },
    });
    return res.json({ success: true, message: 'Document deleted successfully.' });
  } catch (err) {
    console.error('Delete rich doc error:', err);
    return res.status(500).json({ error: 'Failed to delete document.' });
  }
});

module.exports = router;

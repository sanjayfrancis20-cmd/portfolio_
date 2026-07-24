const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/auth');

const prisma = new PrismaClient();

// ================= Home Content =================

// GET /api/home - public
router.get('/home', async (req, res) => {
  try {
    const home = await prisma.homeContent.findFirst({ where: { id: 1 } });
    return res.json(home || {});
  } catch (err) {
    console.error('Fetch home content error:', err);
    return res.status(500).json({ error: 'Failed to fetch home content.' });
  }
});

// PUT /api/home - admin
router.put('/home', authMiddleware, async (req, res) => {
  try {
    const { name, role, description, profileImageUrl, resumePdfUrl } = req.body;
    const updated = await prisma.homeContent.upsert({
      where: { id: 1 },
      update: { name, role, description, profileImageUrl, resumePdfUrl },
      create: { id: 1, name, role, description, profileImageUrl, resumePdfUrl },
    });
    return res.json(updated);
  } catch (err) {
    console.error('Update home content error:', err);
    return res.status(500).json({ error: 'Failed to update home content.' });
  }
});

// ================= Projects =================

// GET /api/projects - public
router.get('/projects', async (req, res) => {
  try {
    const projects = await prisma.project.findMany();
    // Parse tags back to array for frontend
    const parsed = projects.map(p => ({
      ...p,
      tags: p.tags ? p.tags.split(',').map(t => t.trim()) : [],
    }));
    return res.json(parsed);
  } catch (err) {
    console.error('Fetch projects error:', err);
    return res.status(500).json({ error: 'Failed to fetch projects.' });
  }
});

// POST /api/projects - admin
router.post('/projects', authMiddleware, async (req, res) => {
  try {
    const { title, meta, tags, category, thumb, live, code } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Project title is required.' });
    }
    const tagString = Array.isArray(tags) ? tags.join(',') : tags || '';

    const newProject = await prisma.project.create({
      data: { title, meta, tags: tagString, category: category || 'react', thumb: thumb || '', live: live || '#', code: code || '#' },
    });
    return res.status(201).json({
      ...newProject,
      tags: newProject.tags.split(',').map(t => t.trim()),
    });
  } catch (err) {
    console.error('Create project error:', err);
    return res.status(500).json({ error: 'Failed to create project.' });
  }
});

// PUT /api/projects/:id - admin
router.put('/projects/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, meta, tags, category, thumb, live, code } = req.body;
    const tagString = Array.isArray(tags) ? tags.join(',') : tags || '';

    const updatedProject = await prisma.project.update({
      where: { id: parseInt(id) },
      data: { title, meta, tags: tagString, category, thumb, live, code },
    });
    return res.json({
      ...updatedProject,
      tags: updatedProject.tags.split(',').map(t => t.trim()),
    });
  } catch (err) {
    console.error('Update project error:', err);
    return res.status(500).json({ error: 'Failed to update project.' });
  }
});

// DELETE /api/projects/:id - admin
router.delete('/projects/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.project.delete({
      where: { id: parseInt(id) },
    });
    return res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    console.error('Delete project error:', err);
    return res.status(500).json({ error: 'Failed to delete project.' });
  }
});

// ================= Resume Timeline & Skills =================

// GET /api/resume - public
router.get('/resume', async (req, res) => {
  try {
    const education = await prisma.education.findMany({ orderBy: { id: 'desc' } });
    const skills = await prisma.skill.findMany();
    const aboutMe = await prisma.aboutMe.findMany();
    return res.json({ education, skills, aboutMe });
  } catch (err) {
    console.error('Fetch resume data error:', err);
    return res.status(500).json({ error: 'Failed to fetch resume details.' });
  }
});

// POST /api/resume/education - admin
router.post('/resume/education', authMiddleware, async (req, res) => {
  try {
    const { year, head, company, description } = req.body;
    if (!year || !head || !company) {
      return res.status(400).json({ error: 'Year, Head/Title, and Company are required.' });
    }
    const newEdu = await prisma.education.create({
      data: { year, head, company, description: description || '' },
    });
    return res.status(201).json(newEdu);
  } catch (err) {
    console.error('Add education error:', err);
    return res.status(500).json({ error: 'Failed to add education item.' });
  }
});

// PUT /api/resume/education/:id - admin
router.put('/resume/education/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { year, head, company, description } = req.body;
    const updatedEdu = await prisma.education.update({
      where: { id: parseInt(id) },
      data: { year, head, company, description },
    });
    return res.json(updatedEdu);
  } catch (err) {
    console.error('Update education error:', err);
    return res.status(500).json({ error: 'Failed to update education item.' });
  }
});

// DELETE /api/resume/education/:id - admin
router.delete('/resume/education/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.education.delete({
      where: { id: parseInt(id) },
    });
    return res.json({ success: true, message: 'Education item deleted successfully.' });
  } catch (err) {
    console.error('Delete education error:', err);
    return res.status(500).json({ error: 'Failed to delete education item.' });
  }
});

// POST /api/resume/skills - admin
router.post('/resume/skills', authMiddleware, async (req, res) => {
  try {
    const { name, logo, link } = req.body;
    if (!name || !logo) {
      return res.status(400).json({ error: 'Skill Name and Logo URL are required.' });
    }
    const newSkill = await prisma.skill.create({
      data: { name, logo, link: link || null },
    });
    return res.status(201).json(newSkill);
  } catch (err) {
    console.error('Add skill error:', err);
    return res.status(500).json({ error: 'Failed to add skill item.' });
  }
});

// PUT /api/resume/skills/:id - admin
router.put('/resume/skills/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, logo, link } = req.body;
    const updatedSkill = await prisma.skill.update({
      where: { id: parseInt(id) },
      data: { name, logo, link: link || null },
    });
    return res.json(updatedSkill);
  } catch (err) {
    console.error('Update skill error:', err);
    return res.status(500).json({ error: 'Failed to update skill item.' });
  }
});

// DELETE /api/resume/skills/:id - admin
router.delete('/resume/skills/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.skill.delete({
      where: { id: parseInt(id) },
    });
    return res.json({ success: true, message: 'Skill deleted successfully.' });
  } catch (err) {
    console.error('Delete skill error:', err);
    return res.status(500).json({ error: 'Failed to delete skill.' });
  }
});

// POST /api/resume/about - admin (upsert key-value)
router.post('/resume/about', authMiddleware, async (req, res) => {
  try {
    const { key, value } = req.body;
    if (!key || value === undefined) {
      return res.status(400).json({ error: 'Key and Value are required.' });
    }
    const item = await prisma.aboutMe.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
    return res.json(item);
  } catch (err) {
    console.error('Upsert about info error:', err);
    return res.status(500).json({ error: 'Failed to update About Me details.' });
  }
});

// DELETE /api/resume/about/:key - admin
router.delete('/resume/about/:key', authMiddleware, async (req, res) => {
  try {
    const { key } = req.params;
    await prisma.aboutMe.delete({
      where: { key },
    });
    return res.json({ success: true, message: 'About item deleted.' });
  } catch (err) {
    console.error('Delete about info error:', err);
    return res.status(500).json({ error: 'Failed to delete About Me item.' });
  }
});

// ================= Contact Info =================

// GET /api/contact - public
router.get('/contact', async (req, res) => {
  try {
    const info = await prisma.contactInfo.findFirst({ where: { id: 1 } });
    return res.json(info || {});
  } catch (err) {
    console.error('Fetch contact settings error:', err);
    return res.status(500).json({ error: 'Failed to fetch contact information.' });
  }
});

// PUT /api/contact - admin
router.put('/contact', authMiddleware, async (req, res) => {
  try {
    const { phone, email, address } = req.body;
    const updated = await prisma.contactInfo.upsert({
      where: { id: 1 },
      update: { phone, email, address },
      create: { id: 1, phone, email, address },
    });
    return res.json(updated);
  } catch (err) {
    console.error('Update contact settings error:', err);
    return res.status(500).json({ error: 'Failed to update contact settings.' });
  }
});

module.exports = router;

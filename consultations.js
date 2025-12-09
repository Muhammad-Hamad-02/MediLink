const express = require('express');
const { db } = require('../database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, (req, res) => {
  const { doctor_id, date, time } = req.body;

  if (!doctor_id || !date || !time) {
    return res.status(400).json({ message: 'doctor_id, date and time are required' });
  }

  try {
    const stmt = db.prepare('INSERT INTO consultations (user_id, doctor_id, date, time) VALUES (?, ?, ?, ?)');
    const info = stmt.run(req.user.id, doctor_id, date, time);
    const created = db.prepare('SELECT * FROM consultations WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/my', authMiddleware, (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM consultations WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

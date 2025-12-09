const express = require('express');
const { db } = require('../database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, (req, res) => {
  const { items, total_amount } = req.body;

  if (!Array.isArray(items) || items.length === 0 || !total_amount) {
    return res.status(400).json({ message: 'Invalid order payload' });
  }

  try {
    const stmt = db.prepare('INSERT INTO orders (user_id, items, total_amount) VALUES (?, ?, ?)');
    const info = stmt.run(req.user.id, JSON.stringify(items), total_amount);
    const created = db.prepare('SELECT * FROM orders WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/my', authMiddleware, (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

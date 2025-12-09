const express = require('express');
const { db } = require('../database');
const { authMiddleware, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware, adminOnly);

router.get('/users', (req, res) => {
  try {
    const users = db.prepare('SELECT id, name, email, role, address, created_at FROM users ORDER BY created_at DESC').all();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete all non-admin users
router.delete('/users/non-admin', (req, res) => {
  try {
    const stmt = db.prepare("DELETE FROM users WHERE role != 'admin'");
    const info = stmt.run();
    res.json({ message: 'Non-admin users deleted', changes: info.changes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/orders', (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/consultations', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM consultations ORDER BY created_at DESC').all();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

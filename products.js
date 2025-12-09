const express = require('express');
const { db } = require('../database');

const router = express.Router();

// Get all medicines (with optional search)
router.get('/', (req, res) => {
    const { search, category } = req.query;
    let query = 'SELECT * FROM medicines WHERE 1=1';
    const params = [];

    if (search) {
        query += ' AND name LIKE ?';
        params.push(`%${search}%`);
    }

    if (category) {
        query += ' AND category = ?';
        params.push(category);
    }

    try {
        const medicines = db.prepare(query).all(...params);
        res.json(medicines);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get medicine by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    try {
        const medicine = db.prepare('SELECT * FROM medicines WHERE id = ?').get(id);
        if (!medicine) {
            return res.status(404).json({ message: 'Medicine not found' });
        }
        res.json(medicine);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;

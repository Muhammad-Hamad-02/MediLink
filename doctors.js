const express = require('express');
const { db } = require('../database');

const router = express.Router();

// Get all doctors (with optional specialization filter)
router.get('/', (req, res) => {
    const { specialization } = req.query;
    let query = 'SELECT * FROM doctors WHERE 1=1';
    const params = [];

    if (specialization) {
        query += ' AND specialization = ?';
        params.push(specialization);
    }

    try {
        const doctors = db.prepare(query).all(...params);
        res.json(doctors);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get doctor by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    try {
        const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(id);
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }
        res.json(doctor);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;

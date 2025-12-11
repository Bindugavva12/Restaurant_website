const express = require('express');
const Reservation = require('../models/Reservation');
const auth = require('../middleware/auth');
const router = express.Router();

// Create reservation
router.post('/reserve', auth, async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, message } = req.body;

    const reservation = new Reservation({
      userId: req.user._id,
      name,
      email,
      phone,
      date: new Date(date),
      time,
      guests,
      message
    });

    await reservation.save();

    res.status(201).json({
      message: 'Reservation created successfully',
      reservation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user reservations
router.get('/my-reservations', auth, async (req, res) => {
  try {
    const reservations = await Reservation.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all reservations (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const reservations = await Reservation.find().populate('userId', 'username email').sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update reservation status (admin)
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    res.json({ message: 'Reservation status updated', reservation });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
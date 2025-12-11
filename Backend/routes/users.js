const express = require('express');
const User = require('../models/User');
const Reservation = require('../models/Reservation');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const reservations = await Reservation.find({ userId: req.user._id }).sort({ createdAt: -1 });
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.json({
      user,
      reservations,
      orders
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
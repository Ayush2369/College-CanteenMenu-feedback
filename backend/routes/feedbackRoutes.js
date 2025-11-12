const express = require('express');
const Feedback = require('../models/Feedback');
const router = express.Router();

// Add feedback
router.post('/', async (req, res) => {
  try {
    const { username, rating, comment } = req.body;

    // Validate rating
    if (!username || !rating) {
      return res.status(400).json({ error: 'Username and rating are required' });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const feedback = new Feedback({ username, rating, comment });
    await feedback.save();

    res.status(201).json({ message: 'Feedback saved!', feedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all feedbacks
router.get('/', async (req, res) => {
  try {
    const feedbackList = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbackList);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching feedback' });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Response = require('../models/Response');

// @route   POST /api/survey/submit
// @desc    Submit or update survey answers (upsert)
// @access  Private
router.post('/submit', authMiddleware, async (req, res) => {
  try {
    const { answers } = req.body;

    const response = await Response.findOneAndUpdate(
      { user: req.user._id },
      { answers, submittedAt: Date.now() },
      { upsert: true, new: true }
    );

    res.json({ message: 'Answers saved successfully', response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/survey/me
// @desc    Get current user's survey responses
// @access  Private
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const response = await Response.findOne({ user: req.user._id });
    if (!response) {
      return res.status(404).json({ message: 'No responses found' });
    }
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Protected route - requires valid JWT token
router.get('/dashboard', authMiddleware, (req, res) => {
  res.json({
    message: 'Welcome to your protected dashboard!',
    user: req.user,
    timestamp: new Date()
  });
});

// Another protected route example
router.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: 'This is your protected profile',
    user: {
      id: req.user.id,
      username: req.user.username,
      email: req.user.email
    }
  });
});

module.exports = router;

const express = require('express');
const User = require('./User');
const authMiddleware = require('./middleware');

const router = express.Router();

/**
 * POST /register
 * Register a new user
 */
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate inputs
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    // Create user instance and register
    const user = new User(username, password);
    const result = await user.register();

    if (result.success) {
      return res.status(201).json({
        success: true,
        message: 'User registered successfully'
      });
    } else {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * POST /login
 * Login user and create session
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate inputs
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    // Create user instance and login
    const user = new User(username, password);
    const result = await user.login();

    if (result.success) {
      // Create session for the user
      req.session.user = result.user.username;
      return res.status(200).json({
        success: true,
        message: 'Login successful'
      });
    } else {
      return res.status(401).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * GET /dashboard
 * Protected route - only accessible to logged-in users
 */
router.get('/dashboard', authMiddleware, (req, res) => {
  try {
    const username = req.session.user;
    return res.status(200).json({
      success: true,
      message: `Welcome ${username}`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * GET /logout
 * Logout user and destroy session
 */
router.get('/logout', (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Logout failed'
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Logout successful'
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

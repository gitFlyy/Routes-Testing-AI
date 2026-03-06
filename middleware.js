/**
 * Authentication middleware to protect routes
 * Checks if user is logged in by verifying session
 */
const authMiddleware = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.status(401).json({
      success: false,
      message: 'Please login first'
    });
  }
};

module.exports = authMiddleware;

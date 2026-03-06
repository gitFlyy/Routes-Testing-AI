require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cors = require('cors');

// Import routes
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your_secret_key',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: false, // Set to true if using HTTPS
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
}));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/studentDB')
  .then(() => {
    console.log('✓ MongoDB connected successfully');
    console.log('DATABASE: studentDB');
    console.log('COLLECTION: users');
  })
  .catch((err) => {
    console.error('✗ MongoDB connection failed:', err.message);
    process.exit(1);
  });

// Routes
app.use('/', routes);

// Home route - API documentation
app.get('/api', (req, res) => {
  res.json({
    message: 'Login System API',
    endpoints: {
      register: {
        method: 'POST',
        path: '/register',
        body: { username: 'string', password: 'string' },
        description: 'Register a new user'
      },
      login: {
        method: 'POST',
        path: '/login',
        body: { username: 'string', password: 'string' },
        description: 'Login with username and password'
      },
      dashboard: {
        method: 'GET',
        path: '/dashboard',
        description: 'Access protected dashboard (requires login)'
      },
      logout: {
        method: 'GET',
        path: '/logout',
        description: 'Logout and destroy session'
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║   LOGIN SYSTEM - Express.js Server    ║');
  console.log('╚════════════════════════════════════════╝');
  console.log(`\n✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ API Documentation: http://localhost:${PORT}/api`);
  console.log('\nAvailable Routes:');
  console.log('  POST   /register    - Register new user');
  console.log('  POST   /login       - Login user');
  console.log('  GET    /dashboard   - Access dashboard (protected)');
  console.log('  GET    /logout      - Logout user\n');
});

module.exports = app;

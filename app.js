const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session configuration
app.use(session({
  secret: 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set to true in production with HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/about', aboutRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to Express Auth API",
    workflow: "1. Signup -> 2. Login -> 3. Add Dashboard -> 4. Add About",
    endpoints: {
      auth: {
        signup: "POST /api/auth/signup (username, email, password)",
        login: "POST /api/auth/login (email, password)",
        logout: "POST /api/auth/logout",
        me: "GET /api/auth/me",
        allUsers: "GET /api/auth/users - View all users data"
      },
      dashboard: {
        add: "POST /api/dashboard (theme, layout, widgets) - after login",
        get: "GET /api/dashboard"
      },
      about: {
        add: "POST /api/about (firstName, lastName, bio, item) - after login",
        get: "GET /api/about"
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: "Something went wrong!" 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: "Route not found" 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('\nWorkflow:');
  console.log('1. POST /api/auth/signup - Create account');
  console.log('2. POST /api/auth/login - Login');
  console.log('3. POST /api/dashboard - Add dashboard data');
  console.log('4. POST /api/about - Add about data');
  console.log('5. GET /api/dashboard - View dashboard');
  console.log('6. GET /api/about - View about');
  console.log('7. GET /api/auth/users - View ALL users data');
});

module.exports = app;
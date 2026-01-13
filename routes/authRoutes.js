const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isAuthenticated, isNotAuthenticated } = require('../middleware/authMiddleware');

// POST /api/auth/signup - Register new user
router.post('/signup', authController.signup);

// POST /api/auth/login - Login user
router.post('/login', isNotAuthenticated, authController.login);

// POST /api/auth/logout - Logout user
router.post('/logout', isAuthenticated, authController.logout);

// GET /api/auth/me - Get current user
router.get('/me', isAuthenticated, authController.getCurrentUser);

// GET /api/auth/users - Get all users data
router.get('/users', authController.getAllUsers);

module.exports = router;
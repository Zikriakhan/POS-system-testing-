const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// GET /api/dashboard - Get user's dashboard data
router.get('/', isAuthenticated, dashboardController.getDashboard);

// POST /api/dashboard - Add/Update user's dashboard (after login)
router.post('/', isAuthenticated, dashboardController.createOrUpdateDashboard);

module.exports = router;
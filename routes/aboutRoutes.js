const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// GET /api/about - Get user's about data
router.get('/', isAuthenticated, aboutController.getAbout);

// POST /api/about - Add/Update user's about section (after login)
router.post('/', isAuthenticated, aboutController.createOrUpdateAbout);

module.exports = router;
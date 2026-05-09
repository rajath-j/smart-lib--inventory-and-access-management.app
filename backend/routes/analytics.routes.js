const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/analytics.controller');
const { protect, adminOrLibrarian } = require('../middleware/auth.middleware');

router.get('/', protect, adminOrLibrarian, getAnalytics);

module.exports = router;

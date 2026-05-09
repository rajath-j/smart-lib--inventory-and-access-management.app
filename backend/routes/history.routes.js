const express = require('express');
const router = express.Router();
const { getMyHistory, getAllHistory } = require('../controllers/history.controller');
const { protect, adminOrLibrarian } = require('../middleware/auth.middleware');

router.get('/me', protect, getMyHistory);
router.get('/', protect, adminOrLibrarian, getAllHistory);

module.exports = router;

const express = require('express');
const router = express.Router();
const { payFine } = require('../controllers/payment.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/pay-fine', protect, payFine);

module.exports = router;

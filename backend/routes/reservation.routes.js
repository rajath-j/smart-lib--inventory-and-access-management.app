const express = require('express');
const router = express.Router();
const { reserveBook, getMyReservations } = require('../controllers/reservation.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/', protect, reserveBook);
router.get('/me', protect, getMyReservations);

module.exports = router;

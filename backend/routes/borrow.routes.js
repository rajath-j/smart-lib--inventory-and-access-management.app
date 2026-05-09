const express = require('express');
const router = express.Router();
const { borrowBook, returnBook } = require('../controllers/borrow.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/', protect, borrowBook);
router.post('/return', protect, returnBook);

module.exports = router;

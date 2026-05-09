const express = require('express');
const router = express.Router();
const { getBooks, getBookById, addBook, updateBook, deleteBook } = require('../controllers/book.controller');
const { protect, adminOrLibrarian } = require('../middleware/auth.middleware');

router.route('/')
  .get(getBooks)
  .post(protect, adminOrLibrarian, addBook);

router.route('/:id')
  .get(getBookById)
  .put(protect, adminOrLibrarian, updateBook)
  .delete(protect, adminOrLibrarian, deleteBook);

module.exports = router;

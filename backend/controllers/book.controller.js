const prisma = require('../utils/db');
const QRCode = require('qrcode');

// @desc    Get all books (with search & filter)
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
  try {
    const { search, category } = req.query;

    const query = {
      where: {}
    };

    if (search) {
      query.where.OR = [
        { title: { contains: search } },
        { author: { contains: search } }
      ];
    }

    if (category) {
      query.where.category = { contains: category };
    }

    const books = await prisma.book.findMany(query);
    res.json(books);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const book = await prisma.book.findUnique({
      where: { id: parseInt(req.params.id) },
    });

    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a book
// @route   POST /api/books
// @access  Private/Admin
const addBook = async (req, res) => {
  try {
    const { title, author, category, isbn, totalCopies, description, coverImage, shelfLocation } = req.body;

    // Generate a unique string for QR code (e.g. BOOK-<timestamp>-<random>)
    const qrString = `BOOK-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    
    // Generate QR Code data URL
    const qrCodeImage = await QRCode.toDataURL(qrString);

    const book = await prisma.book.create({
      data: {
        title,
        author,
        category,
        isbn,
        totalCopies: parseInt(totalCopies) || 1,
        availableCopies: parseInt(totalCopies) || 1,
        description,
        coverImage,
        shelfLocation,
        qrCode: qrCodeImage, // Storing base64 for simplicity; could also store qrString
      },
    });

    res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = async (req, res) => {
  try {
    const bookId = parseInt(req.params.id);
    const existingBook = await prisma.book.findUnique({ where: { id: bookId } });

    if (!existingBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const updatedBook = await prisma.book.update({
      where: { id: bookId },
      data: req.body,
    });

    res.json(updatedBook);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = async (req, res) => {
  try {
    const bookId = parseInt(req.params.id);
    const existingBook = await prisma.book.findUnique({ where: { id: bookId } });

    if (!existingBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    await prisma.book.delete({ where: { id: bookId } });
    res.json({ message: 'Book removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
};

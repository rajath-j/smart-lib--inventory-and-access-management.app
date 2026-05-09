const prisma = require('../utils/db');

// @desc    Reserve a book
// @route   POST /api/reservations
// @access  Private (Student)
const reserveBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    // 1. Find book
    const book = await prisma.book.findUnique({ where: { id: parseInt(bookId) } });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    
    // 2. Determine Queue Position
    const currentQueue = await prisma.reservation.count({
      where: { bookId: book.id, status: 'ACTIVE' }
    });

    const reservation = await prisma.reservation.create({
      data: {
        userId,
        bookId: book.id,
        queuePosition: currentQueue + 1,
        status: 'ACTIVE'
      }
    });

    if (req.io) {
      req.io.emit('new_reservation', { bookId: book.id, queuePosition: currentQueue + 1 });
    }

    res.status(201).json(reservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user's reservations
// @route   GET /api/reservations/me
// @access  Private
const getMyReservations = async (req, res) => {
  try {
    const reservations = await prisma.reservation.findMany({
      where: { userId: req.user.id },
      include: {
        book: { select: { title: true, coverImage: true } }
      },
      orderBy: { reservationDate: 'desc' }
    });
    res.json(reservations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  reserveBook,
  getMyReservations
};

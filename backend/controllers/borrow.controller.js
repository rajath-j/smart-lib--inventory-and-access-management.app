const prisma = require('../utils/db');

// Helper to calculate fines (e.g. ₹10 per day overdue)
const calculateFine = (dueDate, returnDate) => {
  const due = new Date(dueDate);
  const returned = new Date(returnDate);
  if (returned > due) {
    const diffTime = Math.abs(returned - due);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays * 10;
  }
  return 0;
};

// @desc    Borrow a book via QR Code (or Book ID)
// @route   POST /api/borrow
// @access  Private (Student)
const borrowBook = async (req, res) => {
  try {
    // qrCode scanned from frontend, or just bookId
    const { bookId } = req.body;
    const userId = req.user.id;

    // 1. Find book
    const book = await prisma.book.findUnique({ where: { id: parseInt(bookId) } });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    
    // 2. Check availability
    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: 'Book is currently out of stock' });
    }

    // 3. Set Due Date (e.g., 14 days from now)
    const borrowDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(borrowDate.getDate() + 14);

    // 4. Create BorrowHistory
    const borrowRecord = await prisma.borrowHistory.create({
      data: {
        userId,
        bookId: book.id,
        borrowDate: borrowDate,
        borrowTime: borrowDate.toLocaleTimeString(),
        dueDate: dueDate,
        dueTime: dueDate.toLocaleTimeString(),
        status: 'BORROWED',
      }
    });

    // 5. Update book copies
    await prisma.book.update({
      where: { id: book.id },
      data: { availableCopies: book.availableCopies - 1 }
    });

    // Emitting real-time event for dashboards
    if (req.io) {
      req.io.emit('inventory_update', { bookId: book.id, availableCopies: book.availableCopies - 1 });
      req.io.emit('book_borrowed', { userId, bookId: book.id, title: book.title });
    }

    res.status(201).json(borrowRecord);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Return a borrowed book
// @route   POST /api/borrow/return
// @access  Private (Librarian/Admin or Student via Scanner)
const returnBook = async (req, res) => {
  try {
    const { borrowId } = req.body;
    
    const record = await prisma.borrowHistory.findUnique({
      where: { id: parseInt(borrowId) },
      include: { book: true, user: true }
    });

    if (!record) return res.status(404).json({ message: 'Borrow record not found' });
    if (record.status === 'RETURNED') return res.status(400).json({ message: 'Book already returned' });

    const returnDate = new Date();
    const returnTime = returnDate.toLocaleTimeString();
    const fineAmount = calculateFine(record.dueDate, returnDate);

    // Update Borrow Record
    const updatedRecord = await prisma.borrowHistory.update({
      where: { id: record.id },
      data: {
        returnDate,
        returnTime,
        status: 'RETURNED',
        fineAmount,
        paymentStatus: fineAmount > 0 ? 'UNPAID' : 'PAID'
      }
    });

    // Update Book Copies
    await prisma.book.update({
      where: { id: record.bookId },
      data: { availableCopies: record.book.availableCopies + 1 }
    });

    // If fine is added, update user fineAmount
    if (fineAmount > 0) {
      await prisma.user.update({
        where: { id: record.userId },
        data: { fineAmount: record.user.fineAmount + fineAmount }
      });
      
      // Notify User
      if (req.io) {
        req.io.to(`user_${record.userId}`).emit('new_notification', {
          title: 'Fine Added',
          message: `A fine of ₹${fineAmount} has been added for overdue return of ${record.book.title}.`,
          type: 'ALERT'
        });
      }
    }

    if (req.io) {
      req.io.emit('inventory_update', { bookId: record.bookId, availableCopies: record.book.availableCopies + 1 });
    }

    res.json(updatedRecord);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  borrowBook,
  returnBook
};

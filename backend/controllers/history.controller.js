const prisma = require('../utils/db');

// @desc    Get user's borrow history
// @route   GET /api/history/me
// @access  Private
const getMyHistory = async (req, res) => {
  try {
    const history = await prisma.borrowHistory.findMany({
      where: { userId: req.user.id },
      include: {
        book: {
          select: { title: true, coverImage: true, author: true }
        }
      },
      orderBy: { borrowDate: 'desc' }
    });

    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all borrow history
// @route   GET /api/history
// @access  Private/Admin
const getAllHistory = async (req, res) => {
  try {
    const history = await prisma.borrowHistory.findMany({
      include: {
        book: { select: { title: true } },
        user: { select: { fullName: true, email: true, usn: true } }
      },
      orderBy: { borrowDate: 'desc' }
    });

    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getMyHistory,
  getAllHistory
};

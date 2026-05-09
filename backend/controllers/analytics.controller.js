const prisma = require('../utils/db');

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private/Admin
const getAnalytics = async (req, res) => {
  try {
    const totalBooks = await prisma.book.count();
    const totalUsers = await prisma.user.count({ where: { role: 'STUDENT' } });
    
    const activeBorrows = await prisma.borrowHistory.count({
      where: { status: 'BORROWED' }
    });

    const overdueBooks = await prisma.borrowHistory.count({
      where: {
        status: 'BORROWED',
        dueDate: { lt: new Date() }
      }
    });

    const lowStockBooks = await prisma.book.findMany({
      where: { availableCopies: { lte: 2 } },
      select: { title: true, availableCopies: true },
      take: 5
    });

    // Recent activities
    const recentActivities = await prisma.borrowHistory.findMany({
      include: {
        user: { select: { fullName: true } },
        book: { select: { title: true } }
      },
      orderBy: { createdAt: 'desc' },
      take: 10
    });

    res.json({
      totalBooks,
      totalUsers,
      activeBorrows,
      overdueBooks,
      lowStockBooks,
      recentActivities
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAnalytics
};

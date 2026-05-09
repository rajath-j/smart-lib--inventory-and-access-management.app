const prisma = require('../utils/db');

// @desc    Process Mock UPI Payment for Fines
// @route   POST /api/payments/pay-fine
// @access  Private
const payFine = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, upiId } = req.body; // mock upiId just for show

    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (user.fineAmount <= 0) {
      return res.status(400).json({ message: 'No pending fines' });
    }

    if (amount < user.fineAmount) {
      return res.status(400).json({ message: 'Please pay the full fine amount' });
    }

    // Process Mock Payment - Assume Success
    
    // 1. Reset user fine
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { fineAmount: 0 }
    });

    // 2. Update payment status in borrow history
    await prisma.borrowHistory.updateMany({
      where: { userId: userId, paymentStatus: 'UNPAID', fineAmount: { gt: 0 } },
      data: { paymentStatus: 'PAID' }
    });

    res.json({ message: 'Payment successful', user: { fineAmount: updatedUser.fineAmount } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  payFine
};

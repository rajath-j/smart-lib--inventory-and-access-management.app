const cron = require('node-cron');
const prisma = require('../utils/db');

const startCronJobs = (io) => {
  // Check every hour
  cron.schedule('0 * * * *', async () => {
    console.log('Running scheduled job: Checking for overdue books...');

    try {
      const now = new Date();
      
      const overdueBorrows = await prisma.borrowHistory.findMany({
        where: {
          status: 'BORROWED',
          dueDate: { lt: now }
        },
        include: { user: true, book: true }
      });

      for (const record of overdueBorrows) {
        // Create notification
        const notificationMessage = `Your borrowed book "${record.book.title}" is overdue. Please return it to avoid further fines.`;

        // Check if a notification for this overdue book has been sent today
        // (Simplified for prototype: we just send it if they haven't been notified in the last 24h or we just send it once. 
        // Here we just send it as a simple alert).
        await prisma.notification.create({
          data: {
            userId: record.userId,
            title: 'Book Overdue Alert',
            message: notificationMessage,
            type: 'DUE'
          }
        });

        if (io) {
          io.to(`user_${record.userId}`).emit('new_notification', {
            title: 'Book Overdue Alert',
            message: notificationMessage,
            type: 'DUE'
          });
        }
      }
      
      console.log(`Sent ${overdueBorrows.length} overdue alerts.`);
    } catch (error) {
      console.error('Error in cron job:', error);
    }
  });

  // Daily Fine Updater (Runs at midnight)
  cron.schedule('0 0 * * *', async () => {
    console.log('Running daily fine update...');
    try {
      // Find all overdue books
      const now = new Date();
      const overdueBorrows = await prisma.borrowHistory.findMany({
        where: { status: 'BORROWED', dueDate: { lt: now } }
      });

      for (const record of overdueBorrows) {
        // Add ₹10 fine per day. Note: The actual calculation is done at return time
        // but here we can just maintain a live count if needed.
        // For our implementation, fineAmount in User table is updated when RETURNED. 
        // We can just keep it dynamic here to update the history record if we want live fines.
        const diffTime = Math.abs(now - new Date(record.dueDate));
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const newFine = diffDays * 10;

        await prisma.borrowHistory.update({
          where: { id: record.id },
          data: { fineAmount: newFine }
        });
      }
    } catch (error) {
      console.error('Error in daily fine cron:', error);
    }
  });
};

module.exports = startCronJobs;

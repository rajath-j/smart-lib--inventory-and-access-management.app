require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth.routes');
const bookRoutes = require('./routes/book.routes');
// const userRoutes = require('./routes/user.routes');
const borrowRoutes = require('./routes/borrow.routes');
const historyRoutes = require('./routes/history.routes');
const reservationRoutes = require('./routes/reservation.routes');
const notificationRoutes = require('./routes/notification.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const paymentRoutes = require('./routes/payment.routes');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Make io accessible to our router
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Default routes for testing in browser
app.get('/', (req, res) => {
  res.send('Smart Library Backend is Running! Access /api for endpoints.');
});

app.get('/api', (req, res) => {
  res.json({ message: 'Smart Library API is Active' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
// app.use('/api/users', userRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/payments', paymentRoutes);

// Socket.io for Real-time features
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // User can join a room with their userId to receive personal notifications
  socket.on('join_user_room', (userId) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Start Cron Jobs
const startCronJobs = require('./cron/jobs');
startCronJobs(io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectDB } = require('./config/database');
const { sendSuccess, sendError } = require('./utils/responseHandler');
const taskRoutes = require('./routes/taskRoutes');
const memberRoutes = require('./routes/memberRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  return sendSuccess(res, 200, 'Welcome to Team Management API', {
    version: '1.0.0',
    endpoints: {
      tasks: '/api/tasks',
      members: '/api/members',
      taskStats: '/api/tasks/stats'
    }
  });
});

app.use('/api/tasks', taskRoutes);
app.use('/api/members', memberRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  return sendError(res, 500, 'Something went wrong!', { error: err.message });
});

// 404 handler
app.use((req, res) => {
  return sendError(res, 404, 'Route not found');
});

// Khởi động server
const startServer = async () => {
  try {
    // Kết nối database
    await connectDB();
    
    // Khởi động server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📝 API Documentation: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();


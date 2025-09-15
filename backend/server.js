const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const { connectDB, testConnection } = require('./src/config/database');

// Import routes
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const studentRoutes = require('./src/routes/students');
const teacherRoutes = require('./src/routes/teachers');
const courseRoutes = require('./src/routes/courses');
const enrollmentRoutes = require('./src/routes/enrollments');
const gradeRoutes = require('./src/routes/grades');
const attendanceRoutes = require('./src/routes/attendance');
const announcementRoutes = require('./src/routes/announcements');

// Initialize Express app
const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Compression middleware
app.use(compression());

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static file serving for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/announcements', announcementRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Student Management System API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    database: 'Not connected (demo mode)',
    endpoints: {
      authentication: ['/api/auth/login', '/api/auth/register', '/api/auth/profile'],
      resources: ['/api/students', '/api/teachers', '/api/courses', '/api/grades']
    }
  });
});

// Demo endpoint to show API structure
app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Student Management System API',
    version: '1.0.0',
    documentation: {
      overview: 'A comprehensive system for managing student records, grades, and academic information',
      features: [
        'Student Management - Complete registration and profile management',
        'Grade Management - Grade entry, calculations, and transcript generation',
        'Course Management - Course creation, enrollment, and scheduling',
        'Authentication - JWT-based authentication with role-based access',
        'Attendance Tracking - Daily attendance records and reporting',
        'Announcements - System-wide communication'
      ],
      endpoints: {
        authentication: {
          'POST /api/auth/login': 'User login with email and password',
          'POST /api/auth/register': 'Register new user account',
          'POST /api/auth/change-password': 'Change user password',
          'GET /api/auth/profile': 'Get current user profile',
          'GET /api/auth/verify': 'Verify token validity'
        },
        resources: {
          'GET /api/students': 'Get all students (Admin/Teacher)',
          'GET /api/teachers': 'Get all teachers (Admin)',
          'GET /api/courses': 'Get all courses',
          'GET /api/grades': 'Get grades data',
          'GET /api/attendance': 'Get attendance records',
          'GET /api/announcements': 'Get system announcements'
        },
        utilities: {
          'GET /api/health': 'API health check',
          'GET /api': 'API documentation (this endpoint)'
        }
      },
      sampleUsage: {
        register: {
          method: 'POST',
          url: '/api/auth/register',
          body: {
            email: 'user@example.com',
            password: 'SecurePassword123!',
            firstName: 'John',
            lastName: 'Doe',
            role: 'student'
          }
        },
        login: {
          method: 'POST',
          url: '/api/auth/login',
          body: {
            email: 'user@example.com',
            password: 'SecurePassword123!'
          }
        }
      },
      authentication_note: 'Include Bearer token in Authorization header for protected endpoints',
      database_status: 'Demo mode - PostgreSQL connection required for full functionality'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error stack:', err.stack);
  
  // Default error
  let error = {
    status: 'error',
    message: 'Internal server error'
  };

  // Validation error
  if (err.name === 'ValidationError') {
    error.status = 'fail';
    error.message = err.message;
    return res.status(400).json(error);
  }

  // JWT error
  if (err.name === 'JsonWebTokenError') {
    error.status = 'fail';
    error.message = 'Invalid token';
    return res.status(401).json(error);
  }

  // JWT expired error
  if (err.name === 'TokenExpiredError') {
    error.status = 'fail';
    error.message = 'Token expired';
    return res.status(401).json(error);
  }

  // Database error
  if (err.code && err.code.startsWith('23')) {
    error.status = 'fail';
    error.message = 'Database constraint violation';
    return res.status(400).json(error);
  }

  // Development error response
  if (process.env.NODE_ENV === 'development') {
    error.message = err.message;
    error.stack = err.stack;
  }

  res.status(err.statusCode || 500).json(error);
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Try to test database connection
    try {
      await testConnection();
      console.log('✅ Database connection established successfully');
    } catch (dbError) {
      console.warn('⚠️ Database connection failed - running in demo mode');
      console.warn('Database error:', dbError.message);
      console.log('📝 To connect to PostgreSQL, follow the instructions in /database/README.md');
    }
    
    // Start the server
    app.listen(PORT, () => {
      console.log('\n🚀 Student Management System API Server Started!');
      console.log('================================================');
      console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🌐 Server URL: http://localhost:${PORT}`);
      console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🔐 API Documentation: http://localhost:${PORT}/api`);
      console.log('================================================');
      console.log('\n📋 Available API Endpoints:');
      console.log('  Authentication:');
      console.log('    POST /api/auth/register  - Register new user');
      console.log('    POST /api/auth/login     - User login');
      console.log('    GET  /api/auth/profile   - Get user profile');
      console.log('  Resources:');
      console.log('    GET  /api/students       - Student management');
      console.log('    GET  /api/teachers       - Teacher management');
      console.log('    GET  /api/courses        - Course management');
      console.log('    GET  /api/grades         - Grade management');
      console.log('    GET  /api/attendance     - Attendance tracking');
      console.log('\n🌐 Open http://localhost:5000/api/health in your browser to test!');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

startServer();

module.exports = app;
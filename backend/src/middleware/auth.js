const jwt = require('jsonwebtoken');
const { query, queries } = require('../config/database');

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        status: 'fail',
        message: 'Access token required'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database
    const result = await query(queries.users.findById, [decoded.userId]);
    
    if (result.rows.length === 0) {
      return res.status(401).json({
        status: 'fail',
        message: 'Invalid token - user not found'
      });
    }

    const user = result.rows[0];
    
    if (!user.is_active) {
      return res.status(401).json({
        status: 'fail',
        message: 'Account is deactivated'
      });
    }

    // Add user to request object
    req.user = {
      id: user.id,
      email: user.email,
      role: user.role,
      first_name: user.first_name,
      last_name: user.last_name
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        status: 'fail',
        message: 'Invalid token'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 'fail',
        message: 'Token expired'
      });
    }

    console.error('Auth middleware error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

// Middleware to check user roles
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'fail',
        message: 'Authentication required'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'fail',
        message: 'Insufficient permissions'
      });
    }

    next();
  };
};

// Middleware to check if user can access resource
const authorizeOwnershipOrRole = (resourceUserIdField = 'user_id', allowedRoles = ['admin']) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          status: 'fail',
          message: 'Authentication required'
        });
      }

      // Admin and allowed roles can access any resource
      if (allowedRoles.includes(req.user.role)) {
        return next();
      }

      // Check if user owns the resource
      const resourceId = req.params.id;
      let checkQuery;
      let params;

      // Determine which table to check based on the route
      if (req.route.path.includes('/students')) {
        checkQuery = 'SELECT user_id FROM students WHERE id = $1';
        params = [resourceId];
      } else if (req.route.path.includes('/teachers')) {
        checkQuery = 'SELECT user_id FROM teachers WHERE id = $1';
        params = [resourceId];
      } else {
        // For direct user resource access
        checkQuery = 'SELECT id FROM users WHERE id = $1';
        params = [resourceId];
      }

      const result = await query(checkQuery, params);
      
      if (result.rows.length === 0) {
        return res.status(404).json({
          status: 'fail',
          message: 'Resource not found'
        });
      }

      const resourceUserId = result.rows[0][resourceUserIdField] || result.rows[0].id;
      
      if (resourceUserId !== req.user.id) {
        return res.status(403).json({
          status: 'fail',
          message: 'Access denied - insufficient permissions'
        });
      }

      next();
    } catch (error) {
      console.error('Authorization error:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  };
};

// Middleware to get current user's student profile
const getCurrentStudent = async (req, res, next) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({
        status: 'fail',
        message: 'Student access required'
      });
    }

    const result = await query(queries.students.findByUserId, [req.user.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: 'Student profile not found'
      });
    }

    req.student = result.rows[0];
    next();
  } catch (error) {
    console.error('Get current student error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

// Middleware to get current user's teacher profile
const getCurrentTeacher = async (req, res, next) => {
  try {
    if (req.user.role !== 'teacher') {
      return res.status(403).json({
        status: 'fail',
        message: 'Teacher access required'
      });
    }

    const result = await query(queries.teachers.findByUserId, [req.user.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: 'Teacher profile not found'
      });
    }

    req.teacher = result.rows[0];
    next();
  } catch (error) {
    console.error('Get current teacher error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

module.exports = {
  authenticateToken,
  authorizeRoles,
  authorizeOwnershipOrRole,
  getCurrentStudent,
  getCurrentTeacher
};
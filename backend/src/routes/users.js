const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

/**
 * @route GET /api/users
 * @desc Get all users (admin only)
 * @access Private/Admin
 */
router.get('/', authorizeRoles('admin'), (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Users endpoint - implementation pending'
  });
});

/**
 * @route GET /api/users/:id
 * @desc Get user by ID
 * @access Private
 */
router.get('/:id', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Get user by ID - implementation pending'
  });
});

module.exports = router;
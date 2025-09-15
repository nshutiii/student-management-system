const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const { query: dbQuery, queries, transaction } = require('../config/database');
const { hashPassword } = require('../utils/auth');
const {
  authenticateToken, 
  authorizeRoles, 
  authorizeOwnershipOrRole, 
  getCurrentStudent
} = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Validation middleware
const validateStudent = [
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),
  body('lastName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('studentId')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Student ID must be between 3 and 20 characters'),
  body('dateOfBirth')
    .isDate()
    .withMessage('Please provide a valid date of birth'),
  body('gender')
    .optional()
    .isIn(['Male', 'Female', 'Other'])
    .withMessage('Gender must be Male, Female, or Other'),
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),
  body('address')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Address must be less than 500 characters'),
  body('guardianName')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Guardian name must be less than 200 characters'),
  body('guardianPhone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid guardian phone number'),
  body('guardianEmail')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid guardian email')
];

const validateStudentUpdate = [
  param('id').isUUID().withMessage('Invalid student ID'),
  body('dateOfBirth')
    .optional()
    .isDate()
    .withMessage('Please provide a valid date of birth'),
  body('gender')
    .optional()
    .isIn(['Male', 'Female', 'Other'])
    .withMessage('Gender must be Male, Female, or Other'),
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),
  body('address')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Address must be less than 500 characters'),
  body('guardianName')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Guardian name must be less than 200 characters'),
  body('guardianPhone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid guardian phone number'),
  body('guardianEmail')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid guardian email'),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'graduated', 'suspended'])
    .withMessage('Status must be active, inactive, graduated, or suspended')
];

// Helper function to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'fail',
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

/**
 * @route GET /api/students
 * @desc Get all students with pagination and filtering
 * @access Private/Admin/Teacher
 */
router.get('/', authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', status = '' } = req.query;
    const offset = (page - 1) * limit;
    
    let queryText = queries.students.findAll;
    let queryParams = [];
    
    // Add search functionality
    if (search) {
      queryText = `
        SELECT s.*, u.email, u.first_name, u.last_name, u.is_active 
        FROM students s 
        JOIN users u ON s.user_id = u.id 
        WHERE (
          LOWER(u.first_name) LIKE LOWER($1) OR 
          LOWER(u.last_name) LIKE LOWER($1) OR 
          LOWER(s.student_id) LIKE LOWER($1) OR
          LOWER(u.email) LIKE LOWER($1)
        )
      `;
      queryParams.push(`%${search}%`);
    }
    
    // Add status filter
    if (status) {
      const statusCondition = search ? ' AND ' : ' WHERE ';
      queryText += `${statusCondition} s.status = $${queryParams.length + 1}`;
      queryParams.push(status);
    }
    
    // Add pagination
    queryText += ` ORDER BY s.student_id LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`;
    queryParams.push(limit, offset);
    
    const result = await dbQuery(queryText, queryParams);
    
    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) FROM students s JOIN users u ON s.user_id = u.id';
    let countParams = [];
    
    if (search || status) {
      countQuery += ' WHERE ';
      const conditions = [];
      
      if (search) {
        conditions.push(`(
          LOWER(u.first_name) LIKE LOWER($${countParams.length + 1}) OR 
          LOWER(u.last_name) LIKE LOWER($${countParams.length + 1}) OR 
          LOWER(s.student_id) LIKE LOWER($${countParams.length + 1}) OR
          LOWER(u.email) LIKE LOWER($${countParams.length + 1})
        )`);
        countParams.push(`%${search}%`);
      }
      
      if (status) {
        conditions.push(`s.status = $${countParams.length + 1}`);
        countParams.push(status);
      }
      
      countQuery += conditions.join(' AND ');
    }
    
    const countResult = await dbQuery(countQuery, countParams);
    const totalStudents = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalStudents / limit);
    
    res.status(200).json({
      status: 'success',
      message: 'Students retrieved successfully',
      data: {
        students: result.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalStudents,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
    
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

/**
 * @route GET /api/students/me
 * @desc Get current student's profile
 * @access Private/Student
 */
router.get('/me', getCurrentStudent, async (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Student profile retrieved successfully',
      data: {
        student: req.student
      }
    });
  } catch (error) {
    console.error('Get current student error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

/**
 * @route GET /api/students/:id
 * @desc Get student by ID
 * @access Private (Own record or Admin/Teacher)
 */
router.get('/:id', 
  param('id').isUUID().withMessage('Invalid student ID'),
  handleValidationErrors,
  authorizeOwnershipOrRole('user_id', ['admin', 'teacher']),
  async (req, res) => {
    try {
      const { id } = req.params;
      
      const result = await dbQuery(queries.students.findById, [id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({
          status: 'fail',
          message: 'Student not found'
        });
      }
      
      const student = result.rows[0];
      
      res.status(200).json({
        status: 'success',
        message: 'Student retrieved successfully',
        data: {
          student
        }
      });
      
    } catch (error) {
      console.error('Get student error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }
);

/**
 * @route POST /api/students
 * @desc Create new student
 * @access Private/Admin
 */
router.post('/', 
  authorizeRoles('admin'), 
  validateStudent, 
  handleValidationErrors, 
  async (req, res) => {
    try {
      const {
        firstName, lastName, email, studentId, dateOfBirth, 
        gender, phone, address, guardianName, guardianPhone, 
        guardianEmail, password = 'TempPassword123!'
      } = req.body;
      
      // Create student in a transaction
      const result = await transaction(async (client) => {
        // Check if email already exists
        const emailCheck = await client.query(queries.users.findByEmail, [email]);
        if (emailCheck.rows.length > 0) {
          throw new Error('Email already exists');
        }
        
        // Check if student ID already exists
        const studentIdCheck = await client.query(
          'SELECT id FROM students WHERE student_id = $1', 
          [studentId]
        );
        if (studentIdCheck.rows.length > 0) {
          throw new Error('Student ID already exists');
        }
        
        // Hash password
        const hashedPassword = await hashPassword(password);
        
        // Create user
        const userResult = await client.query(queries.users.create, [
          email, hashedPassword, 'student', firstName, lastName
        ]);
        
        const newUser = userResult.rows[0];
        
        // Create student profile
        const studentResult = await client.query(queries.students.create, [
          newUser.id, studentId, dateOfBirth, gender, phone, address,
          guardianName, guardianPhone, guardianEmail, 
          new Date().toISOString().split('T')[0], // admission_date
          'active'
        ]);
        
        // Get complete student record
        const completeStudent = await client.query(queries.students.findById, [studentResult.rows[0].id]);
        
        return completeStudent.rows[0];
      });
      
      res.status(201).json({
        status: 'success',
        message: 'Student created successfully',
        data: {
          student: result
        }
      });
      
    } catch (error) {
      console.error('Create student error:', error);
      
      if (error.message === 'Email already exists') {
        return res.status(409).json({
          status: 'fail',
          message: 'A user with this email already exists'
        });
      }
      
      if (error.message === 'Student ID already exists') {
        return res.status(409).json({
          status: 'fail',
          message: 'Student ID is already taken'
        });
      }
      
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }
);

/**
 * @route PUT /api/students/:id
 * @desc Update student profile
 * @access Private (Own record or Admin)
 */
router.put('/:id',
  validateStudentUpdate,
  handleValidationErrors,
  authorizeOwnershipOrRole('user_id', ['admin']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const {
        dateOfBirth, gender, phone, address, guardianName, 
        guardianPhone, guardianEmail, status
      } = req.body;
      
      // Check if student exists
      const existingStudent = await dbQuery(queries.students.findById, [id]);
      if (existingStudent.rows.length === 0) {
        return res.status(404).json({
          status: 'fail',
          message: 'Student not found'
        });
      }
      
      // Update student record
      const result = await dbQuery(queries.students.update, [
        id, dateOfBirth || existingStudent.rows[0].date_of_birth,
        gender || existingStudent.rows[0].gender,
        phone || existingStudent.rows[0].phone,
        address || existingStudent.rows[0].address,
        guardianName || existingStudent.rows[0].guardian_name,
        guardianPhone || existingStudent.rows[0].guardian_phone,
        guardianEmail || existingStudent.rows[0].guardian_email,
        status || existingStudent.rows[0].status
      ]);
      
      // Get updated student record
      const updatedStudent = await dbQuery(queries.students.findById, [id]);
      
      res.status(200).json({
        status: 'success',
        message: 'Student updated successfully',
        data: {
          student: updatedStudent.rows[0]
        }
      });
      
    } catch (error) {
      console.error('Update student error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }
);

/**
 * @route DELETE /api/students/:id
 * @desc Deactivate student (soft delete)
 * @access Private/Admin
 */
router.delete('/:id',
  param('id').isUUID().withMessage('Invalid student ID'),
  handleValidationErrors,
  authorizeRoles('admin'),
  async (req, res) => {
    try {
      const { id } = req.params;
      
      // Check if student exists
      const existingStudent = await dbQuery(queries.students.findById, [id]);
      if (existingStudent.rows.length === 0) {
        return res.status(404).json({
          status: 'fail',
          message: 'Student not found'
        });
      }
      
      // Soft delete - deactivate user and set student status to inactive
      await transaction(async (client) => {
        await client.query(queries.users.deactivate, [existingStudent.rows[0].user_id]);
        await client.query(
          'UPDATE students SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
          ['inactive', id]
        );
      });
      
      res.status(200).json({
        status: 'success',
        message: 'Student deactivated successfully'
      });
      
    } catch (error) {
      console.error('Delete student error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }
);

/**
 * @route GET /api/students/:id/enrollments
 * @desc Get student's enrollments
 * @access Private (Own record or Admin/Teacher)
 */
router.get('/:id/enrollments',
  param('id').isUUID().withMessage('Invalid student ID'),
  handleValidationErrors,
  authorizeOwnershipOrRole('user_id', ['admin', 'teacher']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { semester } = req.query;
      
      let queryText = `
        SELECT 
          e.*, 
          c.course_code, 
          c.course_name, 
          c.credits,
          cs.section_name,
          cs.room_number,
          cs.schedule,
          s.semester_name,
          ay.year_name,
          CONCAT(tu.first_name, ' ', tu.last_name) as teacher_name
        FROM enrollments e
        JOIN class_sections cs ON e.class_section_id = cs.id
        JOIN courses c ON cs.course_id = c.id
        JOIN semesters s ON cs.semester_id = s.id
        JOIN academic_years ay ON s.academic_year_id = ay.id
        JOIN teachers t ON cs.teacher_id = t.id
        JOIN users tu ON t.user_id = tu.id
        WHERE e.student_id = $1
      `;
      
      const queryParams = [id];
      
      if (semester) {
        queryText += ` AND s.id = $2`;
        queryParams.push(semester);
      }
      
      queryText += ` ORDER BY ay.year_name DESC, s.semester_name DESC`;
      
      const result = await dbQuery(queryText, queryParams);
      
      res.status(200).json({
        status: 'success',
        message: 'Student enrollments retrieved successfully',
        data: {
          enrollments: result.rows
        }
      });
      
    } catch (error) {
      console.error('Get student enrollments error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  }
);

module.exports = router;

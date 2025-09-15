# Student Management System - Backend API

This is the backend API for the Student Management System built with Node.js and Express.js.

## Prerequisites

- Node.js v18 or higher
- PostgreSQL v13 or higher
- npm or yarn package manager

## Installation

1. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file with your actual configuration values.

3. **Set up the database:**
   Follow the instructions in `/database/README.md` to set up PostgreSQL and create the database schema.

## Development

1. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The API will be available at http://localhost:5000

2. **Start the production server:**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/change-password` - Change password
- `GET /api/auth/profile` - Get current user profile
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/verify` - Verify token validity

### Core Resources
- `/api/users` - User management
- `/api/students` - Student management
- `/api/teachers` - Teacher management
- `/api/courses` - Course management
- `/api/enrollments` - Enrollment management
- `/api/grades` - Grade management
- `/api/attendance` - Attendance tracking
- `/api/announcements` - System announcements

### Health Check
- `GET /api/health` - API health status

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js      # Database configuration
│   ├── controllers/         # Route controllers
│   ├── middleware/
│   │   └── auth.js         # Authentication middleware
│   ├── models/             # Data models
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── users.js        # User routes
│   │   ├── students.js     # Student routes
│   │   ├── teachers.js     # Teacher routes
│   │   ├── courses.js      # Course routes
│   │   ├── enrollments.js  # Enrollment routes
│   │   ├── grades.js       # Grade routes
│   │   ├── attendance.js   # Attendance routes
│   │   └── announcements.js # Announcement routes
│   └── utils/
│       └── auth.js         # Authentication utilities
├── uploads/                # File uploads directory
├── .env.example            # Environment variables template
├── package.json           # Project dependencies
└── server.js              # Main server file
```

## Environment Variables

Required environment variables (see `.env.example`):

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT signing secret
- `JWT_EXPIRES_IN` - JWT expiration time
- `FRONTEND_URL` - Frontend URL for CORS

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation
- SQL injection protection through parameterized queries

## Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "status": "fail",
  "message": "Error message",
  "errors": [
    // Validation errors (if applicable)
  ]
}
```

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Database errors
- Server errors
- Not found errors

## Development Status

✅ **Completed:**
- Project setup and structure
- Database configuration
- Authentication system (JWT)
- User authentication routes
- Security middleware
- Error handling
- Basic route structure

🔄 **In Progress:**
- Student management endpoints
- Grade management system
- Course management
- Enrollment system
- Attendance tracking
- Reporting features

⏳ **Pending:**
- Complete CRUD operations for all resources
- Advanced search and filtering
- File upload handling
- Email notifications
- Comprehensive testing suite

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Add tests for new functionality
4. Submit a pull request

## License

This project is licensed under the MIT License.
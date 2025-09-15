# 🎓 Student Management System

<div align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white" alt="JWT" />
</div>

<br />

<div align="center">
  <h3>🚀 A comprehensive, full-stack Student Management System built with modern web technologies</h3>
  <p>Complete academic management solution with authentication, role-based access, and beautiful UI</p>
</div>

---

## ✨ Features

### 🔐 **Authentication & Authorization**
- JWT-based secure authentication
- Role-based access control (Admin, Teacher, Student)
- Password hashing with bcrypt
- Session management

### 👥 **Student Management**
- Complete student registration and profiles
- Student information tracking
- Guardian/parent contact management
- Academic status monitoring

### 📚 **Academic Management**
- Course creation and management
- Class sections and scheduling
- Enrollment system
- Academic year and semester management

### 📊 **Grade Management**
- Assignment creation and grading
- Grade calculations and analytics
- Transcript generation
- Performance tracking

### 📅 **Attendance System**
- Daily attendance tracking
- Attendance reports
- Absence management

### 📱 **Modern UI/UX**
- Responsive design for all devices
- Beautiful, intuitive interface
- Real-time updates
- Dark/Light mode support

## 🏗️ Project Structure

```
student-management-system/
├── 🔙 backend/              # Node.js/Express API server
│   ├── src/
│   │   ├── config/          # Database and app configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Authentication & security middleware
│   │   ├── models/          # Data models
│   │   ├── routes/          # API routes
│   │   └── utils/           # Utility functions
│   ├── uploads/             # File uploads
│   └── package.json
├── 🎨 frontend/             # React TypeScript application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React contexts (Auth, etc.)
│   │   ├── pages/           # Application pages
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript type definitions
│   │   └── utils/           # Utility functions
│   └── package.json
├── 🗄️ database/            # Database schema and setup
│   ├── schema.sql          # Complete database schema
│   ├── sample_data.sql     # Sample/demo data
│   └── README.md           # Database setup instructions
├── 📁 docs/                # Documentation
└── 🧪 tests/               # Test suites
```

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Primary database
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Client-side routing
- **React Hook Form** - Form management
- **Axios** - HTTP client

### Development & DevOps
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **Nodemon** - Development server

## 📋 Prerequisites

- **Node.js** v18.0 or higher
- **PostgreSQL** v13.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/student-management-system.git
cd student-management-system
```

### 2. Database Setup
```bash
cd database
# Follow instructions in database/README.md
psql -U postgres -c "CREATE DATABASE student_management_system;"
psql -U postgres -d student_management_system -f schema.sql
psql -U postgres -d student_management_system -f sample_data.sql  # Optional: for demo data
```

### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm start
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Documentation**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 🔑 Demo Credentials

After loading sample data, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@school.edu | password123 |
| **Teacher** | dr.smith@school.edu | password123 |
| **Student** | alice.brown@student.edu | password123 |

## 📖 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `POST /api/auth/change-password` - Change password
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify token

### Core Resource Endpoints
- `GET /api/students` - List students (Admin/Teacher)
- `POST /api/students` - Create student (Admin)
- `GET /api/students/:id` - Get student details
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Additional Endpoints
- `/api/teachers` - Teacher management
- `/api/courses` - Course management
- `/api/grades` - Grade management
- `/api/attendance` - Attendance tracking
- `/api/announcements` - System announcements

## 🔒 Security Features

- **JWT Authentication** with secure token management
- **Password Hashing** using bcrypt with configurable rounds
- **Rate Limiting** to prevent abuse
- **CORS Protection** with configurable origins
- **Input Validation** using express-validator
- **SQL Injection Protection** through parameterized queries
- **XSS Protection** with helmet security headers

## 🎯 Key Features Implemented

✅ **Complete Authentication System**  
✅ **Role-based Authorization**  
✅ **Student Management CRUD**  
✅ **Beautiful Responsive UI**  
✅ **Database Schema & Sample Data**  
✅ **API Documentation**  
✅ **Security Middleware**  
✅ **Error Handling**  
✅ **TypeScript Support**  

## 🔄 Development Roadmap

- [ ] **Grade Management System**
- [ ] **Course Enrollment System**
- [ ] **Attendance Tracking**
- [ ] **Reporting & Analytics**
- [ ] **Email Notifications**
- [ ] **File Upload System**
- [ ] **Advanced Search & Filtering**
- [ ] **Data Export (CSV, PDF)**
- [ ] **Real-time Notifications**
- [ ] **Mobile Application**

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Run all tests
npm run test:all
```

## 📱 Screenshots

### Login Page
![Login Screenshot](https://via.placeholder.com/800x500?text=Login+Page)

### Dashboard
![Dashboard Screenshot](https://via.placeholder.com/800x500?text=Dashboard)

### Student Management
![Students Screenshot](https://via.placeholder.com/800x500?text=Student+Management)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. **Fork** the repository
2. **Create** your feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 💬 Support

If you have any questions or need help getting started, please:

- 📧 **Email**: [your-email@domain.com]
- 💬 **Discussions**: Use GitHub Discussions
- 🐛 **Issues**: Report bugs via GitHub Issues

---

<div align="center">
  <p><strong>⭐ Don't forget to star this repository if you found it helpful!</strong></p>
  
  <p>Built with ❤️ using modern web technologies</p>
  
  <p>
    <a href="#-student-management-system">⬆️ Back to Top</a>
  </p>
</div>

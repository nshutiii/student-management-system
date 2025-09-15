# 🚀 Setup Guide for Student Management System

## 📋 Quick Setup Checklist

### ✅ Prerequisites Check
- [ ] Node.js v18+ installed
- [ ] PostgreSQL v13+ installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

### 🗃️ Database Setup
1. **Create Database**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database and user
   CREATE DATABASE student_management_system;
   CREATE USER sms_user WITH ENCRYPTED PASSWORD 'your_secure_password';
   GRANT ALL PRIVILEGES ON DATABASE student_management_system TO sms_user;
   \q
   ```

2. **Run Schema**
   ```bash
   cd database
   psql -U sms_user -d student_management_system -f schema.sql
   psql -U sms_user -d student_management_system -f sample_data.sql  # Optional
   ```

### 🔙 Backend Setup
1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Start Backend Server**
   ```bash
   npm start
   # Server runs on http://localhost:5000
   ```

### 🎨 Frontend Setup
1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   # Application runs on http://localhost:3000
   ```

## 🔑 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@school.edu | password123 |
| **Teacher** | dr.smith@school.edu | password123 |
| **Student** | alice.brown@student.edu | password123 |

## 🌐 Access Points

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Documentation**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check if PostgreSQL is running
   - Verify database credentials in `.env`
   - Ensure database exists

2. **Frontend Build Issues**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

3. **Port Already in Use**
   - Backend (5000): Change `PORT` in `.env`
   - Frontend (3000): Use `PORT=3001 npm start`

### Environment Variables

Create `backend/.env` file:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=student_management_system
DB_USER=sms_user
DB_PASSWORD=your_secure_password
JWT_SECRET=your_super_secret_jwt_key_make_it_very_long_and_secure
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
```

## 🚀 Production Deployment

### Using PM2 (Recommended)
```bash
# Install PM2
npm install -g pm2

# Start backend with PM2
cd backend
pm2 start server.js --name "sms-backend"

# Build and serve frontend
cd frontend
npm run build
pm2 serve build 3000 --name "sms-frontend" --spa
```

### Using Docker
```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 📊 Performance Tips

1. **Database Optimization**
   - Enable connection pooling (already configured)
   - Add database indexes for frequently queried fields
   - Use database caching for static data

2. **Frontend Optimization**
   - Enable code splitting
   - Implement lazy loading for routes
   - Optimize bundle size with webpack-bundle-analyzer

3. **Security Checklist**
   - Change default JWT secret
   - Use HTTPS in production
   - Enable rate limiting
   - Regular security updates

## 📚 Development Workflow

1. **Code Style**
   ```bash
   # Run linting
   npm run lint
   
   # Format code
   npm run format
   ```

2. **Testing**
   ```bash
   # Backend tests
   cd backend && npm test
   
   # Frontend tests
   cd frontend && npm test
   ```

3. **Database Migrations**
   ```bash
   # Create new migration
   npm run migration:create <name>
   
   # Run migrations
   npm run migration:up
   ```

## 💡 Next Steps

After successful setup:

1. **Customize Configuration**
   - Update branding and colors in Tailwind config
   - Modify database schema for your needs
   - Add additional user roles if required

2. **Extend Functionality**
   - Implement grade management system
   - Add course enrollment features
   - Create reporting dashboards

3. **Deploy to Production**
   - Set up CI/CD pipeline
   - Configure production database
   - Set up monitoring and logging

## 🆘 Need Help?

- 📖 Check the [API Documentation](http://localhost:5000/api)
- 🐛 Report issues on GitHub
- 💬 Join our community discussions
- 📧 Contact support

---

**🎉 Congratulations! Your Student Management System is ready to use!**
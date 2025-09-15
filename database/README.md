# Database Setup

This directory contains the database schema and setup files for the Student Management System.

## Prerequisites

- PostgreSQL 13+ installed and running
- Database user with CREATE DATABASE privileges

## Setup Instructions

### 1. Create Database and User

Connect to PostgreSQL as a superuser and run:

```sql
CREATE DATABASE student_management_system;
CREATE USER sms_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE student_management_system TO sms_user;
```

### 2. Connect to the Database

```bash
psql -U sms_user -d student_management_system
```

### 3. Create Schema

Run the schema creation script:

```bash
psql -U sms_user -d student_management_system -f schema.sql
```

### 4. Load Sample Data (Optional)

For development and testing, load sample data:

```bash
psql -U sms_user -d student_management_system -f sample_data.sql
```

## Environment Variables

Set the following environment variables for the application:

```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=student_management_system
DB_USER=sms_user
DB_PASSWORD=your_secure_password
```

## Database Schema Overview

### Core Tables

- **users**: Authentication and basic user information
- **students**: Student-specific information and profiles
- **teachers**: Teacher-specific information and profiles
- **courses**: Course catalog and information
- **class_sections**: Specific instances of courses in semesters
- **enrollments**: Student enrollments in class sections
- **grades**: Individual assignment grades
- **assignments**: Assignments and assessments
- **attendance**: Daily attendance records
- **academic_records**: Semester and cumulative academic records

### Supporting Tables

- **academic_years**: Academic year definitions
- **semesters**: Semester periods within academic years
- **assignment_categories**: Grade category definitions (Quiz, Exam, etc.)
- **announcements**: System announcements

## Sample Login Credentials

After loading sample data, you can use these credentials to test the system:

### Admin
- Email: admin@school.edu
- Password: password123

### Teachers
- Email: dr.smith@school.edu (Computer Science)
- Email: prof.johnson@school.edu (Mathematics)  
- Email: dr.williams@school.edu (Physics)
- Password: password123

### Students
- Email: alice.brown@student.edu
- Email: bob.davis@student.edu
- Email: carol.wilson@student.edu
- Email: david.miller@student.edu
- Email: eva.garcia@student.edu
- Password: password123

## Backup and Restore

### Create Backup
```bash
pg_dump -U sms_user -d student_management_system > backup.sql
```

### Restore from Backup
```bash
psql -U sms_user -d student_management_system < backup.sql
```

## Performance Considerations

- Indexes are created on frequently queried columns
- UUID primary keys provide better distributed system support
- Triggers automatically update timestamp columns
- Foreign key constraints ensure data integrity

## Security Notes

- All passwords in sample data are hashed using bcrypt
- UUIDs are used as primary keys to prevent enumeration attacks
- Role-based access control is implemented at the application level
- Sensitive teacher data (salary) should be restricted in production
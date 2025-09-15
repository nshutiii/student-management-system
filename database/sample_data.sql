-- Sample Data for Student Management System
-- This file contains test data for development and testing purposes

-- Insert assignment categories first
INSERT INTO assignment_categories (name, weight) VALUES 
('Quiz', 15.00),
('Midterm Exam', 25.00),
('Final Exam', 35.00),
('Project', 20.00),
('Homework', 5.00);

-- Insert academic year
INSERT INTO academic_years (year_name, start_date, end_date, is_current) VALUES 
('2023-2024', '2023-08-15', '2024-06-30', true);

-- Get the academic year ID for semesters
INSERT INTO semesters (academic_year_id, semester_name, start_date, end_date, is_current) 
SELECT id, 'Fall 2023', '2023-08-15', '2023-12-15', true 
FROM academic_years WHERE year_name = '2023-2024';

INSERT INTO semesters (academic_year_id, semester_name, start_date, end_date, is_current) 
SELECT id, 'Spring 2024', '2024-01-15', '2024-05-15', false 
FROM academic_years WHERE year_name = '2023-2024';

-- Insert sample users (admin)
INSERT INTO users (email, password_hash, role, first_name, last_name) VALUES
('admin@school.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'admin', 'John', 'Administrator');

-- Insert sample teachers
INSERT INTO users (email, password_hash, role, first_name, last_name) VALUES
('dr.smith@school.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'teacher', 'Jane', 'Smith'),
('prof.johnson@school.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'teacher', 'Robert', 'Johnson'),
('dr.williams@school.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'teacher', 'Emily', 'Williams');

-- Insert teacher profiles
INSERT INTO teachers (user_id, teacher_id, department, qualification, specialization, phone, hire_date, salary, status)
SELECT u.id, 'TCH001', 'Computer Science', 'Ph.D. Computer Science', 'Artificial Intelligence', '555-0101', '2020-08-01', 75000.00, 'active'
FROM users u WHERE u.email = 'dr.smith@school.edu';

INSERT INTO teachers (user_id, teacher_id, department, qualification, specialization, phone, hire_date, salary, status)
SELECT u.id, 'TCH002', 'Mathematics', 'M.S. Mathematics', 'Applied Mathematics', '555-0102', '2019-08-01', 65000.00, 'active'
FROM users u WHERE u.email = 'prof.johnson@school.edu';

INSERT INTO teachers (user_id, teacher_id, department, qualification, specialization, phone, hire_date, salary, status)
SELECT u.id, 'TCH003', 'Physics', 'Ph.D. Physics', 'Quantum Physics', '555-0103', '2021-01-15', 70000.00, 'active'
FROM users u WHERE u.email = 'dr.williams@school.edu';

-- Insert sample students
INSERT INTO users (email, password_hash, role, first_name, last_name) VALUES
('alice.brown@student.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'student', 'Alice', 'Brown'),
('bob.davis@student.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'student', 'Bob', 'Davis'),
('carol.wilson@student.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'student', 'Carol', 'Wilson'),
('david.miller@student.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'student', 'David', 'Miller'),
('eva.garcia@student.edu', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdJzU8QmPiPYq7W', 'student', 'Eva', 'Garcia');

-- Insert student profiles
INSERT INTO students (user_id, student_id, date_of_birth, gender, phone, address, guardian_name, guardian_phone, guardian_email, admission_date, status)
SELECT u.id, 'STU001', '2001-03-15', 'Female', '555-1001', '123 Main St, City, State', 'Mary Brown', '555-2001', 'mary.brown@email.com', '2023-08-15', 'active'
FROM users u WHERE u.email = 'alice.brown@student.edu';

INSERT INTO students (user_id, student_id, date_of_birth, gender, phone, address, guardian_name, guardian_phone, guardian_email, admission_date, status)
SELECT u.id, 'STU002', '2000-11-22', 'Male', '555-1002', '456 Oak Ave, City, State', 'John Davis', '555-2002', 'john.davis@email.com', '2023-08-15', 'active'
FROM users u WHERE u.email = 'bob.davis@student.edu';

INSERT INTO students (user_id, student_id, date_of_birth, gender, phone, address, guardian_name, guardian_phone, guardian_email, admission_date, status)
SELECT u.id, 'STU003', '2001-07-08', 'Female', '555-1003', '789 Pine Rd, City, State', 'Sarah Wilson', '555-2003', 'sarah.wilson@email.com', '2023-08-15', 'active'
FROM users u WHERE u.email = 'carol.wilson@student.edu';

INSERT INTO students (user_id, student_id, date_of_birth, gender, phone, address, guardian_name, guardian_phone, guardian_email, admission_date, status)
SELECT u.id, 'STU004', '2001-01-30', 'Male', '555-1004', '321 Elm St, City, State', 'Michael Miller', '555-2004', 'michael.miller@email.com', '2023-08-15', 'active'
FROM users u WHERE u.email = 'david.miller@student.edu';

INSERT INTO students (user_id, student_id, date_of_birth, gender, phone, address, guardian_name, guardian_phone, guardian_email, admission_date, status)
SELECT u.id, 'STU005', '2000-09-12', 'Female', '555-1005', '654 Maple Dr, City, State', 'Carmen Garcia', '555-2005', 'carmen.garcia@email.com', '2023-08-15', 'active'
FROM users u WHERE u.email = 'eva.garcia@student.edu';

-- Insert sample courses
INSERT INTO courses (course_code, course_name, description, credits, department, prerequisites, is_active) VALUES
('CS101', 'Introduction to Computer Science', 'Basic concepts of programming and computer science', 3, 'Computer Science', '[]', true),
('CS201', 'Data Structures and Algorithms', 'Advanced programming concepts, data structures, and algorithms', 4, 'Computer Science', '["CS101"]', true),
('MATH101', 'Calculus I', 'Differential calculus and its applications', 4, 'Mathematics', '[]', true),
('MATH201', 'Calculus II', 'Integral calculus and series', 4, 'Mathematics', '["MATH101"]', true),
('PHYS101', 'General Physics I', 'Mechanics, waves, and thermodynamics', 4, 'Physics', '["MATH101"]', true);

-- Insert class sections for Fall 2023 semester
INSERT INTO class_sections (course_id, teacher_id, semester_id, section_name, max_capacity, room_number, schedule)
SELECT c.id, t.id, s.id, 'A', 25, 'CS-101', '{"monday": "09:00-10:30", "wednesday": "09:00-10:30", "friday": "09:00-10:30"}'
FROM courses c, teachers t, semesters s 
WHERE c.course_code = 'CS101' AND t.teacher_id = 'TCH001' AND s.semester_name = 'Fall 2023';

INSERT INTO class_sections (course_id, teacher_id, semester_id, section_name, max_capacity, room_number, schedule)
SELECT c.id, t.id, s.id, 'A', 20, 'CS-201', '{"tuesday": "10:00-11:30", "thursday": "10:00-11:30"}'
FROM courses c, teachers t, semesters s 
WHERE c.course_code = 'CS201' AND t.teacher_id = 'TCH001' AND s.semester_name = 'Fall 2023';

INSERT INTO class_sections (course_id, teacher_id, semester_id, section_name, max_capacity, room_number, schedule)
SELECT c.id, t.id, s.id, 'A', 30, 'MATH-101', '{"monday": "11:00-12:30", "wednesday": "11:00-12:30", "friday": "11:00-12:30"}'
FROM courses c, teachers t, semesters s 
WHERE c.course_code = 'MATH101' AND t.teacher_id = 'TCH002' AND s.semester_name = 'Fall 2023';

INSERT INTO class_sections (course_id, teacher_id, semester_id, section_name, max_capacity, room_number, schedule)
SELECT c.id, t.id, s.id, 'A', 25, 'PHYS-101', '{"tuesday": "14:00-15:30", "thursday": "14:00-15:30"}'
FROM courses c, teachers t, semesters s 
WHERE c.course_code = 'PHYS101' AND t.teacher_id = 'TCH003' AND s.semester_name = 'Fall 2023';

-- Insert sample enrollments
INSERT INTO enrollments (student_id, class_section_id, enrollment_date, status)
SELECT s.id, cs.id, '2023-08-20', 'enrolled'
FROM students s, class_sections cs, courses c
WHERE s.student_id = 'STU001' AND cs.course_id = c.id AND c.course_code = 'CS101';

INSERT INTO enrollments (student_id, class_section_id, enrollment_date, status)
SELECT s.id, cs.id, '2023-08-20', 'enrolled'
FROM students s, class_sections cs, courses c
WHERE s.student_id = 'STU001' AND cs.course_id = c.id AND c.course_code = 'MATH101';

INSERT INTO enrollments (student_id, class_section_id, enrollment_date, status)
SELECT s.id, cs.id, '2023-08-20', 'enrolled'
FROM students s, class_sections cs, courses c
WHERE s.student_id = 'STU002' AND cs.course_id = c.id AND c.course_code = 'CS101';

INSERT INTO enrollments (student_id, class_section_id, enrollment_date, status)
SELECT s.id, cs.id, '2023-08-20', 'enrolled'
FROM students s, class_sections cs, courses c
WHERE s.student_id = 'STU002' AND cs.course_id = c.id AND c.course_code = 'PHYS101';

INSERT INTO enrollments (student_id, class_section_id, enrollment_date, status)
SELECT s.id, cs.id, '2023-08-20', 'enrolled'
FROM students s, class_sections cs, courses c
WHERE s.student_id = 'STU003' AND cs.course_id = c.id AND c.course_code = 'CS201';

-- Insert sample assignments
INSERT INTO assignments (class_section_id, category_id, title, description, max_points, due_date, is_published)
SELECT cs.id, ac.id, 'Quiz 1: Basic Concepts', 'Quiz covering variables, data types, and basic operations', 20, '2023-09-15 23:59:00', true
FROM class_sections cs, courses c, assignment_categories ac
WHERE cs.course_id = c.id AND c.course_code = 'CS101' AND ac.name = 'Quiz';

INSERT INTO assignments (class_section_id, category_id, title, description, max_points, due_date, is_published)
SELECT cs.id, ac.id, 'Programming Project 1', 'Create a simple calculator program', 100, '2023-10-01 23:59:00', true
FROM class_sections cs, courses c, assignment_categories ac
WHERE cs.course_id = c.id AND c.course_code = 'CS101' AND ac.name = 'Project';

INSERT INTO assignments (class_section_id, category_id, title, description, max_points, due_date, is_published)
SELECT cs.id, ac.id, 'Midterm Exam', 'Comprehensive midterm examination', 100, '2023-10-20 14:00:00', true
FROM class_sections cs, courses c, assignment_categories ac
WHERE cs.course_id = c.id AND c.course_code = 'MATH101' AND ac.name = 'Midterm Exam';

-- Insert sample grades
INSERT INTO grades (student_id, assignment_id, points_earned, late_submission, submission_date, graded_by, graded_at)
SELECT s.id, a.id, 18, false, '2023-09-14 20:30:00', t.id, '2023-09-16 10:00:00'
FROM students s, assignments a, class_sections cs, courses c, teachers t
WHERE s.student_id = 'STU001' AND a.title = 'Quiz 1: Basic Concepts' 
    AND a.class_section_id = cs.id AND cs.course_id = c.id AND c.course_code = 'CS101'
    AND t.teacher_id = 'TCH001';

INSERT INTO grades (student_id, assignment_id, points_earned, late_submission, submission_date, graded_by, graded_at)
SELECT s.id, a.id, 15, false, '2023-09-15 18:45:00', t.id, '2023-09-16 10:15:00'
FROM students s, assignments a, class_sections cs, courses c, teachers t
WHERE s.student_id = 'STU002' AND a.title = 'Quiz 1: Basic Concepts'
    AND a.class_section_id = cs.id AND cs.course_id = c.id AND c.course_code = 'CS101'
    AND t.teacher_id = 'TCH001';

-- Insert sample attendance records
INSERT INTO attendance (student_id, class_section_id, date, status, recorded_by)
SELECT s.id, cs.id, '2023-08-21', 'present', t.id
FROM students s, class_sections cs, courses c, teachers t
WHERE s.student_id = 'STU001' AND cs.course_id = c.id AND c.course_code = 'CS101' AND t.teacher_id = 'TCH001';

INSERT INTO attendance (student_id, class_section_id, date, status, recorded_by)
SELECT s.id, cs.id, '2023-08-23', 'present', t.id
FROM students s, class_sections cs, courses c, teachers t
WHERE s.student_id = 'STU001' AND cs.course_id = c.id AND c.course_code = 'CS101' AND t.teacher_id = 'TCH001';

INSERT INTO attendance (student_id, class_section_id, date, status, recorded_by)
SELECT s.id, cs.id, '2023-08-21', 'late', t.id
FROM students s, class_sections cs, courses c, teachers t
WHERE s.student_id = 'STU002' AND cs.course_id = c.id AND c.course_code = 'CS101' AND t.teacher_id = 'TCH001';

-- Insert sample announcement
INSERT INTO announcements (title, content, author_id, target_audience, is_published, publish_date)
SELECT 'Welcome to Fall 2023 Semester', 
       'Welcome to the new academic year! Please review your schedules and ensure you have all required textbooks. Classes begin on August 21st.',
       u.id, 'all', true, '2023-08-15 09:00:00'
FROM users u WHERE u.email = 'admin@school.edu';

INSERT INTO announcements (title, content, author_id, target_audience, is_published, publish_date)
SELECT 'CS101 Lab Requirements', 
       'Students enrolled in CS101 must attend the weekly lab sessions. Lab times will be announced in class.',
       u.id, 'students', true, '2023-08-25 14:00:00'
FROM users u WHERE u.email = 'dr.smith@school.edu';
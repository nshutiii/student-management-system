// User Types
export interface User {
  id: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'teacher' | 'student';
}

// Student Types
export interface Student {
  id: string;
  user_id: string;
  student_id: string;
  date_of_birth: string;
  gender?: 'Male' | 'Female' | 'Other';
  phone?: string;
  address?: string;
  guardian_name?: string;
  guardian_phone?: string;
  guardian_email?: string;
  admission_date: string;
  graduation_date?: string;
  status: 'active' | 'inactive' | 'graduated' | 'suspended';
  created_at: string;
  updated_at: string;
  // From joined user table
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
}

export interface CreateStudentData {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  dateOfBirth: string;
  gender?: 'Male' | 'Female' | 'Other';
  phone?: string;
  address?: string;
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  password?: string;
}

export interface UpdateStudentData {
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other';
  phone?: string;
  address?: string;
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  status?: 'active' | 'inactive' | 'graduated' | 'suspended';
}

// Teacher Types
export interface Teacher {
  id: string;
  user_id: string;
  teacher_id: string;
  department: string;
  qualification: string;
  specialization: string;
  phone?: string;
  hire_date: string;
  status: 'active' | 'inactive' | 'terminated';
  created_at: string;
  updated_at: string;
  // From joined user table
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
}

// Course Types
export interface Course {
  id: string;
  course_code: string;
  course_name: string;
  description?: string;
  credits: number;
  department: string;
  prerequisites?: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Academic Types
export interface AcademicYear {
  id: string;
  year_name: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  created_at: string;
}

export interface Semester {
  id: string;
  academic_year_id: string;
  semester_name: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  created_at: string;
}

// Enrollment Types
export interface Enrollment {
  id: string;
  student_id: string;
  class_section_id: string;
  enrollment_date: string;
  status: 'enrolled' | 'dropped' | 'completed';
  final_grade?: string;
  grade_points?: number;
  created_at: string;
  updated_at: string;
  // From joined tables
  course_code: string;
  course_name: string;
  credits: number;
  section_name: string;
  room_number: string;
  schedule: Record<string, string>;
  semester_name: string;
  year_name: string;
  teacher_name: string;
}

// Grade Types
export interface Grade {
  id: string;
  student_id: string;
  assignment_id: string;
  points_earned: number;
  late_submission: boolean;
  submission_date?: string;
  comments?: string;
  graded_by: string;
  graded_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Assignment {
  id: string;
  class_section_id: string;
  category_id: string;
  title: string;
  description?: string;
  max_points: number;
  due_date?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

// Attendance Types
export interface Attendance {
  id: string;
  student_id: string;
  class_section_id: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes?: string;
  recorded_by: string;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  status: 'success' | 'fail' | 'error';
  message: string;
  data?: T;
  errors?: string[];
}

export interface PaginatedResponse<T = any> {
  status: 'success';
  message: string;
  data: {
    students?: T[];
    teachers?: T[];
    courses?: T[];
    [key: string]: any;
    pagination: {
      currentPage: number;
      totalPages: number;
      totalStudents?: number;
      totalTeachers?: number;
      totalCourses?: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    };
  };
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export interface AuthUser {
  user: User;
  tokens: AuthTokens;
}

// Form Types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'select' | 'textarea' | 'date' | 'tel';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    required?: string;
    pattern?: {
      value: RegExp;
      message: string;
    };
    minLength?: {
      value: number;
      message: string;
    };
    maxLength?: {
      value: number;
      message: string;
    };
  };
}

// UI Types
export interface TableColumn<T = any> {
  key: keyof T | string;
  title: string;
  sortable?: boolean;
  render?: (value: any, record: T) => React.ReactNode;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

// Dashboard Types
export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalCourses: number;
  totalEnrollments: number;
  activeStudents: number;
  inactiveStudents: number;
}

// Navigation Types
export interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  current?: boolean;
  roles?: ('admin' | 'teacher' | 'student')[];
}

// Search and Filter Types
export interface SearchFilters {
  search?: string;
  status?: string;
  department?: string;
  semester?: string;
  page?: number;
  limit?: number;
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}
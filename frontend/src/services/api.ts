import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { 
  LoginCredentials, 
  RegisterData, 
  User, 
  Student, 
  CreateStudentData, 
  UpdateStudentData,
  ApiResponse, 
  PaginatedResponse, 
  AuthTokens,
  SearchFilters 
} from '../types';

class ApiService {
  private api: AxiosInstance;
  private readonly baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  constructor() {
    this.api = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle errors
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Helper method to handle API responses
  private handleResponse<T>(response: AxiosResponse<ApiResponse<T>>): T {
    return response.data.data as T;
  }

  // Authentication methods
  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await this.api.post<ApiResponse<{ user: User; tokens: AuthTokens }>>('/auth/login', credentials);
    const data = this.handleResponse(response);
    
    // Store tokens in localStorage
    localStorage.setItem('accessToken', data.tokens.accessToken);
    localStorage.setItem('refreshToken', data.tokens.refreshToken);
    
    return data;
  }

  async register(userData: RegisterData): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await this.api.post<ApiResponse<{ user: User; tokens: AuthTokens }>>('/auth/register', userData);
    const data = this.handleResponse(response);
    
    // Store tokens in localStorage
    localStorage.setItem('accessToken', data.tokens.accessToken);
    localStorage.setItem('refreshToken', data.tokens.refreshToken);
    
    return data;
  }

  async logout(): Promise<void> {
    try {
      await this.api.post('/auth/logout');
    } catch (error) {
      // Continue with logout even if API call fails
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  }

  async getCurrentUser(): Promise<{ user: User }> {
    const response = await this.api.get<ApiResponse<{ user: User }>>('/auth/profile');
    return this.handleResponse(response);
  }

  async changePassword(passwords: { currentPassword: string; newPassword: string }): Promise<void> {
    await this.api.post('/auth/change-password', passwords);
  }

  async verifyToken(): Promise<{ user: User }> {
    const response = await this.api.get<ApiResponse<{ user: User }>>('/auth/verify');
    return this.handleResponse(response);
  }

  // Student methods
  async getStudents(filters: SearchFilters = {}): Promise<PaginatedResponse<Student>['data']> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await this.api.get<PaginatedResponse<Student>>(`/students?${params}`);
    return response.data.data;
  }

  async getStudent(id: string): Promise<{ student: Student }> {
    const response = await this.api.get<ApiResponse<{ student: Student }>>(`/students/${id}`);
    return this.handleResponse(response);
  }

  async getCurrentStudent(): Promise<{ student: Student }> {
    const response = await this.api.get<ApiResponse<{ student: Student }>>('/students/me');
    return this.handleResponse(response);
  }

  async createStudent(studentData: CreateStudentData): Promise<{ student: Student }> {
    const response = await this.api.post<ApiResponse<{ student: Student }>>('/students', studentData);
    return this.handleResponse(response);
  }

  async updateStudent(id: string, studentData: UpdateStudentData): Promise<{ student: Student }> {
    const response = await this.api.put<ApiResponse<{ student: Student }>>(`/students/${id}`, studentData);
    return this.handleResponse(response);
  }

  async deleteStudent(id: string): Promise<void> {
    await this.api.delete(`/students/${id}`);
  }

  async getStudentEnrollments(id: string, semester?: string): Promise<any[]> {
    const params = semester ? `?semester=${semester}` : '';
    const response = await this.api.get<ApiResponse<{ enrollments: any[] }>>(`/students/${id}/enrollments${params}`);
    return this.handleResponse(response).enrollments;
  }

  // Teacher methods
  async getTeachers(filters: SearchFilters = {}): Promise<any> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await this.api.get(`/teachers?${params}`);
    return response.data;
  }

  // Course methods
  async getCourses(filters: SearchFilters = {}): Promise<any> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await this.api.get(`/courses?${params}`);
    return response.data;
  }

  // Grade methods
  async getGrades(filters: SearchFilters = {}): Promise<any> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await this.api.get(`/grades?${params}`);
    return response.data;
  }

  // Attendance methods
  async getAttendance(filters: SearchFilters = {}): Promise<any> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await this.api.get(`/attendance?${params}`);
    return response.data;
  }

  // Announcement methods
  async getAnnouncements(filters: SearchFilters = {}): Promise<any> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await this.api.get(`/announcements?${params}`);
    return response.data;
  }

  // Health check
  async getHealth(): Promise<any> {
    const response = await this.api.get('/health');
    return response.data;
  }

  // Get API documentation
  async getApiDocs(): Promise<any> {
    const response = await this.api.get('/');
    return response.data;
  }

  // Utility method to check if user is authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  // Get stored access token
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  // Get stored refresh token
  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }
}

// Create and export a singleton instance
export const apiService = new ApiService();
export default apiService;
import Teacher from '../models/Teacher.js';

class AuthService {
  /**
   * Register a new teacher
   * @param {Object} teacherData - The teacher registration data
   * @returns {Object} - Created teacher and token
   */
  async registerTeacher(teacherData) {
    const { name, email, password, subject } = teacherData;

    // Validation
    if (!name || !email || !password || !subject) {
      throw new Error('Please provide all required fields: name, email, password, subject');
    }

    // Check if teacher already exists
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      throw new Error('Teacher with this email already exists');
    }

    // Create teacher
    const teacher = await Teacher.create({
      name,
      email,
      password,
      subject
    });

    // Generate token
    const token = teacher.generateAuthToken();

    return {
      teacher,
      token,
      message: 'Teacher registered successfully'
    };
  }

  /**
   * Login teacher
   * @param {Object} credentials - Login credentials
   * @returns {Object} - Teacher data and token
   */
  async loginTeacher(credentials) {
    const { email, password } = credentials;

    // Validation
    if (!email || !password) {
      throw new Error('Please provide email and password');
    }

    // Check if teacher exists and get password field
    const teacher = await Teacher.findOne({ email }).select('+password');
    if (!teacher) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await teacher.verifyPassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = teacher.generateAuthToken();

    // Remove password from response
    teacher.password = undefined;

    return {
      teacher,
      token,
      message: 'Login successful'
    };
  }

  /**
   * Get teacher by ID
   * @param {string} teacherId - Teacher ID
   * @returns {Object} - Teacher data
   */
  async getTeacherById(teacherId) {
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      throw new Error('Teacher not found');
    }

    return {
      teacher,
      message: 'Teacher retrieved successfully'
    };
  }

  /**
   * Get teacher dashboard data
   * @param {Object} teacher - Current teacher
   * @returns {Object} - Dashboard data
   */
  async getDashboardData(teacher) {
    // You can add more dashboard-specific logic here
    // For example, recent attendance records, statistics, etc.
    
    return {
      teacher,
      message: 'Welcome to the dashboard'
    };
  }

  /**
   * Get teacher profile
   * @param {Object} teacher - Current teacher
   * @returns {Object} - Profile data
   */
  async getProfile(teacher) {
    return {
      teacher,
      message: 'Profile retrieved successfully'
    };
  }
}

export default new AuthService();
import Student from '../models/Student.js';

class StudentService {
  /**
   * Register a new student
   * @param {Object} studentData - The student registration data
   * @returns {Object} - Created student and token
   */
  async registerStudent(studentData) {
    const { name, uid, password, course } = studentData;

    // Validation
    if (!name || !uid || !password || !course) {
      throw new Error('Please provide all required fields: name, uid, password');
    }

    // Check if student already exists
    const existingStudent = await Student.findOne({ uid });
    if (existingStudent) {
      throw new Error('Student with this UID already exists');
    }

    // Create student
    const student = await Student.create({
      name,
      uid,
      password,
      course
    });

    // Generate token
    const token = student.generateAuthToken();

    return {
      student,
      token,
      message: 'Student registered successfully'
    };
  }

  /**
   * Login student
   * @param {Object} credentials - Login credentials
   * @returns {Object} - Student data and token
   */
  async loginStudent(credentials) {
    const { uid, password } = credentials;

    // Validation
    if (!uid || !password) {
      throw new Error('Please provide UID and password');
    }

    // Check if student exists and get password field
    const student = await Student.findOne({ uid }).select('+password');
    if (!student) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await student.verifyPassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = student.generateAuthToken();

    // Remove password from response
    student.password = undefined;

    return {
      student,
      token,
      message: 'Login successful'
    };
  }

  /**
   * Get student by ID
   * @param {string} studentId - Student ID
   * @returns {Object} - Student data
   */
  async getStudentById(studentId) {
    const student = await Student.findById(studentId);
    if (!student) {
      throw new Error('Student not found');
    }

    return {
      student,
      message: 'Student retrieved successfully'
    };
  }

  /**
   * Get student dashboard data
   * @param {Object} student - Current student
   * @returns {Object} - Dashboard data
   */
  async getDashboardData(student) {
    // You can add more dashboard-specific logic here
    // For example, attendance records, course information, etc.
    return {
      student,
      message: 'Welcome to Student Dashboard'
    };
  }

  /**
   * Get student profile
   * @param {Object} student - Current student
   * @returns {Object} - Profile data
   */
  async getProfile(student) {
    return {
      student,
      message: 'Profile retrieved successfully'
    };
  }
}

export default new StudentService();


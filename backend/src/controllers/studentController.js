import studentService from '../services/studentService.js';

// @desc    Register a new student
// @route   POST /api/student/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const result = await studentService.registerStudent(req.body);

    res.cookie('token', result.token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(201).json({
      success: true,
      student: result.student,
      message: result.message
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Login student
// @route   POST /api/student/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const result = await studentService.loginStudent(req.body);

    res.cookie('token', result.token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(201).json({
      success: true,
      student: result.student,
      message: result.message
    });

  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get student dashboard (protected route)
// @route   GET /api/student/dashboard
// @access  Private
const dashboard = async (req, res, next) => {
  try {
    const result = await studentService.getDashboardData(req.user);
    const student = req.student || req.user;
    res.status(200).json({
      success: true,
      ...result,
      student
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current student profile
// @route   GET /api/student/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const result = await studentService.getProfile(req.user);

    res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
};

export { register, login, dashboard, getProfile };
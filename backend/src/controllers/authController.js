import authService from '../services/authService.js';

// @desc    Register a new teacher
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const result = await authService.registerTeacher(req.body);
    res.cookie("token", result.token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/"
    });

    res.status(201).json({
      success: true,
      teacher: result.teacher,
      message: result.message
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Login teacher
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const result = await authService.loginTeacher(req.body);

    res.cookie("token", result.token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/"
    });

    res.status(201).json({
      success: true,
      teacher: result.teacher,
      message: result.message
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get teacher dashboard (protected route)
// @route   GET /api/auth/dashboard
// @access  Private
const dashboard = async (req, res, next) => {
  try {
    const result = await authService.getDashboardData(req.user);

    res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current teacher profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const result = await authService.getProfile(req.user);

    res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
};

export { register, login, dashboard, getProfile };
import jwt from 'jsonwebtoken';
import Teacher from '../models/Teacher.js';

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization') || `Bearer ${req.cookies.token}`;
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7)
      : authHeader;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Invalid token format.'
      });
    }

    const decoded = jwt.verify(token, process.env.FACULTY_SECRET);

    // Try to find user as Teacher first (has email in token)
    let user = null;
    if (decoded.email) {
      user = await Teacher.findById(decoded.teacherId).select('-password');
    }
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token is valid but user not found.'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token.'
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired.'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error during authentication.'
    });
  }
};

export default authMiddleware;


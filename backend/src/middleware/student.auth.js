import jwt from 'jsonwebtoken';
import Student from '../models/Student.js';

export const studentAuth = async (req, res, next) => {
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

        const decoded = jwt.verify(token, process.env.STUDENT_SECRET);

        // Try to find user as Student first (has email in token)
        let user = null;
        if (decoded.uid) {
            user = await Student.findById(decoded.studentId).select('-password');
        }
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Token is valid but user not found.'
            });
        }

        req.student = user;
        next();
    } catch (error) {
        console.log(error)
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


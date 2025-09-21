import express from 'express';
import { register, login, dashboard, getProfile } from '../controllers/studentController.js';
import { studentAuth } from '../middleware/student.auth.js';
import { getStudentAttendanceMatrix } from '../controllers/attendance.ctrl.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/dashboard', studentAuth, dashboard);
router.get('/profile', studentAuth, getProfile);
router.get("/student-attendance", studentAuth, getStudentAttendanceMatrix);

export default router;


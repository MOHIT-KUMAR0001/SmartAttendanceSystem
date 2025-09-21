import { Router } from 'express';
import { generateQrToken, qrScanner } from '../controllers/qr.token.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { studentAuth } from '../middleware/student.auth.js';
import { markAttendance } from '../controllers/attendance.ctrl.js';
import { getAllAttendance } from '../controllers/allAttendance.js';

export const mainRoutes = Router();

mainRoutes.get('/generate-qr-token', authMiddleware, generateQrToken);
mainRoutes.get('/qrscanner', studentAuth, qrScanner, markAttendance);
mainRoutes.post('/fetch-attendance', authMiddleware, getAllAttendance);


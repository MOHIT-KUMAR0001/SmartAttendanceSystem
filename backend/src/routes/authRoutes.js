import express from 'express';
import { register, login, dashboard, getProfile } from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/dashboard', authMiddleware, dashboard);
router.get('/profile', authMiddleware, getProfile);

export default router;


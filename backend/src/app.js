import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import { mainRoutes } from './routes/main.routes.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();
const app = express();

// --- CORRECT CORS CONFIGURATION ---
const allowedOrigins = [
  'https://bug-free-space-train-pxg5gwjrvprhrxv-5173.app.github.dev',
  'https://bug-free-space-train-pxg5gwjrvprhrxv-5173.app.github.dev/api/teacher'
];
const corsOptions = {
  origin: (origin, callback) => {
    // This log is still useful for debugging
    console.log(`[CORS] Incoming request from origin: ${origin}`);
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('This origin is not allowed by CORS policy.'));
    }
  },
  credentials: true,
};
app.use(cors(corsOptions));

// --- Middleware ---
app.use(cookieParser());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// --- Routes & Error Handling ---
// (The rest of your app.js file remains the same)
app.get('/health', (req, res) => res.status(200).json({ success: true, message: 'Server is running' }));
app.use('/api/teacher', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api', mainRoutes);
app.use('*', (req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` }));
app.use(errorHandler);

export default app;


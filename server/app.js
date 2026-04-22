// ================== app.js ==================
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from 'dotenv';
import connectDB from './database/db.js';
import authRouter from './routes/authRouter.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

export const app = express();

config({ path: './config/config.env' });

app.use(cors({
    origin: [process.env.FRONTEND_URL],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/v1/auth', authRouter);

connectDB();

app.use(errorMiddleware);
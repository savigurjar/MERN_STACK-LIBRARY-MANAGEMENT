import express from 'express';
import {errorMiddleware} from "./middleware/errorMiddleware.js"
export const app = express();
import cors from 'cors';
import { config } from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from './database/db.js';
config({ path: './config/config.env' });


app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}))


app.use(cookieParser())
// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();
app.use(errorMiddleware)
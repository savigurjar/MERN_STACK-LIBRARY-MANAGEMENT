import { catchAsyncError } from "../middleware/catchAsyncError";
import ErrorHandler from "../middleware/errorMiddleware.js";
import { User } from "../models/userMode.js";
import bcrypt from "bcrypt";
import crypto from "crypto";

export const register = catchAsyncError(async (req, res, next) => {
    try {
        const { name, email, password } = req.body
            ;
        if (!name || !email || !password) {
            return next(new ErrorHandler("please enter all fields ", 400))
        }
        const isRegistered = await User.findOne({ email, accountVerified: true })
        if (isRegistered) {
            return next(new ErrorHandler("User already registered", 400))
        }

        const registrationAttemptByUSer = await User.find({
            email,
            accountVerified: false,
        });
        if (registrationAttemptByUSer.length >= 5) {
            return next(
                new ErrorHandler(
                    "Too many registration attempts. Please try again later.",
                    400)
            )
        }
    }
    catch (error) {

    }
})
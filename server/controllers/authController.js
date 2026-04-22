import { sendVerificationCode } from "../utils/sendVerificationCode.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { ErrorHandler } from "../middleware/errorMiddleware.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";

export const register = catchAsyncError(async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return next(new ErrorHandler("please enter all fields", 400));
        }

        const isRegistered = await User.findOne({ email, accountVerified: true });
        if (isRegistered) {
            return next(new ErrorHandler("User already registered", 400));
        }

        const attempts = await User.find({ email, accountVerified: false });
        if (attempts.length >= 5) {
            return next(new ErrorHandler("Too many registration attempts", 400));
        }

        if (password.length < 8 || password.length > 16) {
            return next(new ErrorHandler("Password must be between 8 and 16 characters", 400));
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashPassword,
        });

      
        const verificationCode = await user.generateVerificationCode();
        await user.save();

        await sendVerificationCode(verificationCode, email);

        return res.status(200).json({
            success: true,
            message: "Verification email sent"
        });

    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});
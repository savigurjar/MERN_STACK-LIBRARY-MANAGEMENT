import { sendVerificationCode } from "../utils/sendVerificationCode.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { ErrorHandler } from "../middleware/errorMiddleware.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";
import { sendToken } from "../utils/sendToken.js";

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

export const verifyOTP = catchAsyncError(async (req, res, next) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return next(new ErrorHandler("Email or OTP is missing.", 400));
    }

    try {
        const userAllEntries = await User.find({
            email,
            accountVerified: false
        }).sort({ createdAt: -1 });

        if (userAllEntries.length === 0) {
            return next(new ErrorHandler("User not found", 404));
        }

        let user;

        if (userAllEntries.length > 1) {
            user = userAllEntries[0];

            await User.deleteMany({
                _id: { $ne: user._id },
                email,
                accountVerified: false
            });
        } else {
            user = userAllEntries[0];
        }

        if (user.verificationCode !== Number(otp)) {
            return next(new ErrorHandler("Invalid OTP", 400));
        }

        const currentTime = Date.now();
        const verificationCodeExpire = new Date(
            user.verificationCodeExpire
        ).getTime();

        if (currentTime > verificationCodeExpire) {
            return next(new ErrorHandler("OTP expired", 400));
        }

        user.accountVerified = true;
        user.verificationCode = null;
        user.verificationCodeExpire = null;

        await user.save({ validateModifiedOnly: true });

        sendToken(user, 200, "Account verified", res);

    } catch (error) {
        console.log(error); // important for debugging
        return next(new ErrorHandler("Internal server error", 500));
    }
});
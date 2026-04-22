import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },
    accountVerified: {
        type: Boolean,
        default: false
    }
    ,
    borrowedBooks: [{
        bookId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Borrow"
        },
        returned: {
            type: Boolean,
            default: false
        },
        bookTitle: String,
        borrowDate: Date,
        dueDate: Date
    }
    ],
    avatar: {
        public_id: String,
        url: String
    },
    verificationCode: Number,
    verificationCodeExpire: Date,
    resetPasswordToken: String,
    resetPasswordExpire: Date
},
    { timestamps: true });

userSchema.methods.generateVerificationCode = async function () {
    function generateRandomFiveOriginalNumber() {
        const firstDigit = Math.floor(Math.random() * 9) + 1; // Ensure the first digit is between 1 and 9

        const remainingDigits = Math.floor(Math.random() * 10000).toString().padStart(4, '0'); // Generate the remaining 4 digits and pad with zeros if necessary
        return parseInt(firstDigit + remainingDigits);
    }
    const verificationCode = generateRandomFiveOriginalNumber();
    this.verificationCode = verificationCode;
    this.verificationCodeExpire = Date.now() + 15 * 60 * 1000; // Code expires in 15 minutes
    return verificationCode;

}

userSchema.methods.generateToken = function () {
    return jwt.sign(
        { id: this._id },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: process.env.JWT_EXPIRE
        }
    );
};

export const User = mongoose.model("User", userSchema);
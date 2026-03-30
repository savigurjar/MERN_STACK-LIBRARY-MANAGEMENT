class ErrorHandler extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

export const login = (req, res, next) => { }

export const errorMiddleware = (err, req, res, next) => {
    err.message = err.message || "Internal Server Error";
    err.statusCode = err.statusCode || 500;

    if (err.code === 11000) {
        const statusCode = 400;
        const message = 'Duplicate value entered for a field';
        err = new ErrorHandler(message, statusCode);
    }

    if (err.name === "JsonWebTokenError") {
        const statusCode = 401;
        const message = 'Invalid token, Try again';
        err = new ErrorHandler(message, statusCode);
    }

    if (err.name === "TokenExpiredError") {
        const statusCode = 401;
        const message = 'Token expired, Please login again';
        err = new ErrorHandler(message, statusCode);
    }

    const errorMessage = err.errors ? Object.values(err.errors).map((item) => item.message).join(" ") : err.message;

    return res.status(err.statusCode).json({
        success: false,
        message: errorMessage
    });

}
export default errorMiddleware;






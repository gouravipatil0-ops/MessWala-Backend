// File: errorHandler.js

const errorHandler = (err, req, res, next) => {
    if(res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || "Internal Server Error";

    //MongodDB duplicate key error
    if(err.code && err.code === 11000) {
        statusCode = 409;
        message = "Duplicate key error: " + JSON.stringify(err.keyValue);
    }

    // Mongoose validation error
    if(err.name === "ValidationError" || err.name === "CastError") {
        statusCode = 400;
        message = Object.values(err.errors).map(val => val.message).join(", ");
    }

    // JWT authentication error
    if(
        err.name === "JsonWebTokenError" ||
        err.name === "TokenExpiredError"
    ) {
        statusCode = 401;
        message = "Invalid or expired token. Please log in again.";
    }

    // Hide internal server errors in production
    if(process.env.NODE_ENV === "production" && statusCode === 500) {
        message = "An unexpected error occurred. Please try again later.";
    }
    
    res.status(statusCode).json({
        success: false,
        message: message,
        requestId: req.id || null, // Optional: Include a request ID for tracing
    });
};

export default errorHandler;
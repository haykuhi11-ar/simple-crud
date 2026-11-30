import { ERROR_CODES } from "../errors/error-codes.js";

export const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            error: {
                code: ERROR_CODES.INVALID_JSON,
                message: "Invalid JSON in request body"
            }
        });
    }

    const isOperational = error.isOperational === true;

    if (!isOperational) {
        console.error("Unexpected error:", {
            method: req.method,
            url: req.originalUrl,
            error
        });
    }

    const statusCode = isOperational ? (error.statusCode ?? 500) : 500;
    const message = isOperational ? error.message : "Internal server error";
    const response = {
        success: false,
        error: {
            code: isOperational ? error.code : ERROR_CODES.INTERNAL_ERROR,
            message
        }
    };

    if (isOperational && error.details) {
        response.error.details = error.details;
    }

    res.status(statusCode).json(response);
}
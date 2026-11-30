import { ERROR_CODES } from "./error-codes.js";


export class AppError extends Error {
    constructor(message, { statusCode = 500, code = ERROR_CODES.INTERNAL_ERROR, details = null } = {}) {
        super(message);

        this.name = this.constructor.name;
        this.this.statusCode = statusCode;
        this.code = code;
        this.details = details;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}
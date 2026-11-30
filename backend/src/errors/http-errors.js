import { AppError } from "./app-error.js";
import { ERROR_CODES } from "./error-codes.js";


export class BadRequestError extends AppError {
  constructor({
    message = "Bad request",
    code = ERROR_CODES.BAD_REQUEST,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 400,
      code,
      details,
    });
  }
}

export class UnauthorizedError extends AppError {
  constructor({
    message = "Authentication required",
    code = ERROR_CODES.UNAUTHORIZED,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 401,
      code,
      details,
    });
  }
}

export class ForbiddenError extends AppError {
  constructor({
    message = "Access denied",
    code = ERROR_CODES.FORBIDDEN,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 403,
      code,
      details,
    });
  }
}

export class NotFoundError extends AppError {
  constructor({
    message = "Resource not found",
    code = ERROR_CODES.NOT_FOUND,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 404,
      code,
      details,
    });
  }
}

export class ConflictError extends AppError {
  constructor({
    message = "Resource already exists",
    code = ERROR_CODES.CONFLICT,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 409,
      code,
      details,
    });
  }
}

export class ValidationError extends AppError {
  constructor({
    message = "Validation failed",
    code = ERROR_CODES.VALIDATION_ERROR,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 422,
      code,
      details,
    });
  }
}

export class ServiceUnavailableError extends AppError {
  constructor({
    message = "Service unavailable",
    code = ERROR_CODES.SERVICE_UNAVAILABLE,
    details = null,
  } = {}) {
    super(message, {
      statusCode: 503,
      code,
      details,
    });
  }
}
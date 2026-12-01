import { NotFoundError } from "../errors/http-errors.js"

export const notFoundHandler = (req, res, next) => {
    next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
}
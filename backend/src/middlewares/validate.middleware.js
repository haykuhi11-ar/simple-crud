import { ValidationError } from "../errors/http-errors.js";


export const validation = (schema, source = "body") => {
    return (req, res, next) => {
        const result = schema.safeParse(req[source]);

        if (!result.success) {
            const errors = result.error.issues.map(issue => 
                ({
                field: issue.path.join("."),
                message: issue.message
            })
        );
        return next(new ValidationError(errors));
        }
        req.validated = { ...req.validated, [source]: result.data };
        next();
    }
}
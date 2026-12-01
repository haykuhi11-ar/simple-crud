export const asyncHandler = (callback) => {
    return (req, res, next) => {
        Promise.resolve()
        .then(() => callback(req, res, next))
        .catch(next);
    };
}
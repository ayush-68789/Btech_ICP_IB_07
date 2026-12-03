const HttpError = require('../utils/HttpError');

function validateRequest(schema) {
  return function validate(req, _res, next) {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      return next(new HttpError(400, 'VALIDATION_ERROR', 'Request body is invalid.', details));
    }

    req.validatedBody = result.data;
    return next();
  };
}

module.exports = validateRequest;

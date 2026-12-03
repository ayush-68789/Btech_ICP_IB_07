const mongoose = require('mongoose');
const HttpError = require('../utils/HttpError');

module.exports = function errorHandler(err, _req, res, _next) {
  if (res.headersSent) return;

  let status = err.status || 500;
  let code = err.code || 'INTERNAL_SERVER_ERROR';
  let message = err.message || 'An unexpected error occurred.';
  let details = err.details;

  if (err instanceof mongoose.Error.ValidationError) {
    status = 400;
    code = 'VALIDATION_ERROR';
    message = 'Submitted data is invalid.';
    details = Object.values(err.errors).map((item) => ({ path: item.path, message: item.message }));
  } else if (err instanceof mongoose.Error.CastError) {
    status = 400;
    code = 'INVALID_IDENTIFIER';
    message = 'The supplied identifier is invalid.';
  } else if (err.code === 11000) {
    status = 409;
    code = 'CONFLICT';
    message = 'A record with that unique value already exists.';
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    code = 'INVALID_JSON';
    message = 'Request body must be valid JSON.';
  }

  if (!(err instanceof HttpError) && status >= 500) {
    console.error('Unhandled API error:', err);
    if (process.env.NODE_ENV === 'production') message = 'An unexpected error occurred.';
  }

  const payload = { success: false, error: { code, message } };
  if (details && status < 500) payload.error.details = details;
  return res.status(status).json(payload);
};

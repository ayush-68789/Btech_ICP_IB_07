const HttpError = require('../utils/HttpError');
const { isTrustedOrigin } = require('../security/origins');

module.exports = function requireTrustedOrigin(req, _res, next) {
  const origin = req.get('origin');
  if (!isTrustedOrigin(origin)) {
    return next(new HttpError(403, 'ORIGIN_NOT_ALLOWED', 'This request origin is not allowed.'));
  }
  return next();
};

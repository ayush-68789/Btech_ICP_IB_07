const HttpError = require('../utils/HttpError');

function requireRole(...allowedRoles) {
  return function roleGuard(req, _res, next) {
    if (!req.user) {
      return next(new HttpError(401, 'UNAUTHENTICATED', 'Authentication is required.'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new HttpError(403, 'FORBIDDEN', 'You do not have permission to access this resource.'));
    }
    return next();
  };
}

module.exports = requireRole;

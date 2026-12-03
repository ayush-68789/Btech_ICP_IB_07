const { getDatabaseStatus } = require('../config/db');
const HttpError = require('../utils/HttpError');

module.exports = function requireAuthDatabase(_req, _res, next) {
  if (!getDatabaseStatus().isConnected) {
    return next(new HttpError(503, 'AUTH_STORAGE_UNAVAILABLE', 'Team authentication is temporarily unavailable.'));
  }
  return next();
};

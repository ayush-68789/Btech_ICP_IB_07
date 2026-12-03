const User = require('../models/User');
const HttpError = require('../utils/HttpError');
const asyncHandler = require('../utils/asyncHandler');
const { SESSION_COOKIE_NAME, verifySessionToken } = require('../services/authTokens');

module.exports = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  if (!token) {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Authentication is required.');
  }

  let claims;
  try {
    claims = verifySessionToken(token);
  } catch {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Authentication is required.');
  }

  const user = await User.findById(claims.sub).select('+sessionVersion');
  if (!user || !user.isActive || user.sessionVersion !== claims.sv) {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Authentication is required.');
  }

  req.authUser = user;
  req.user = {
    id: String(user._id),
    _id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };

  return next();
});

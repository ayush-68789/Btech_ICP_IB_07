const bcrypt = require('bcrypt');
const User = require('../models/User');
const { getDatabaseStatus } = require('../config/db');
const HttpError = require('../utils/HttpError');
const {
  SESSION_COOKIE_NAME,
  clearSessionCookie,
  getSessionCookieOptions,
  signSessionToken,
  verifySessionToken,
} = require('../services/authTokens');

const BCRYPT_ROUNDS = 12;

function toPublicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
}

exports.login = async (req, res) => {
  const { email, password } = req.validatedBody;
  const user = await User.findOne({ email }).select('+passwordHash +sessionVersion');
  if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  }

  const token = signSessionToken(user);
  res.cookie(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
  return res.json({ success: true, data: { user: toPublicUser(user) } });
};

exports.register = async (req, res) => {
  const { name, email, password } = req.validatedBody;
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await User.create({
    name,
    email,
    passwordHash,
    role: User.ROLES.CUSTOMER,
    isActive: true,
  });

  const token = signSessionToken(user);
  res.cookie(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
  return res.status(201).json({ success: true, data: { user: toPublicUser(user) } });
};

exports.logout = async (req, res) => {
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  if (token && getDatabaseStatus().isConnected) {
    try {
      const claims = verifySessionToken(token);
      await User.findByIdAndUpdate(claims.sub, { $inc: { sessionVersion: 1 } });
    } catch {
      // Logout remains idempotent for expired, invalid, or already-revoked cookies.
    }
  }
  clearSessionCookie(res);
  return res.json({ success: true, data: { loggedOut: true } });
};

exports.me = async (req, res) => {
  const user = req.authUser;
  if (!user || !user.isActive) {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Authentication is required.');
  }
  return res.json({ success: true, data: { user: toPublicUser(user) } });
};

exports.toPublicUser = toPublicUser;
exports.BCRYPT_ROUNDS = BCRYPT_ROUNDS;

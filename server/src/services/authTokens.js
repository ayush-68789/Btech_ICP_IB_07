const jwt = require('jsonwebtoken');
const HttpError = require('../utils/HttpError');
const { getAllowedOrigins } = require('../security/origins');

const SESSION_COOKIE_NAME = 'solarsense_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || /^(change|replace|example|your[-_])/i.test(secret)) {
    throw new Error('Set JWT_SECRET to a random value of at least 32 characters before starting the API.');
  }
  return secret;
}

function getCookieSameSite() {
  const sameSite = (process.env.AUTH_COOKIE_SAME_SITE || 'lax').toLowerCase();
  if (!['strict', 'lax', 'none'].includes(sameSite)) {
    throw new Error('AUTH_COOKIE_SAME_SITE must be strict, lax, or none.');
  }
  if (sameSite === 'none' && process.env.NODE_ENV !== 'production') {
    throw new Error('AUTH_COOKIE_SAME_SITE=none requires HTTPS and NODE_ENV=production.');
  }
  return sameSite;
}

function assertAuthConfiguration() {
  getJwtSecret();
  getCookieSameSite();
  getAllowedOrigins();
}

function getSessionCookieOptions() {
  const sameSite = getCookieSameSite();
  const secure = process.env.NODE_ENV === 'production';
  if (sameSite === 'none' && !secure) {
    throw new Error('Cross-site session cookies require secure HTTPS.');
  }
  return {
    httpOnly: true,
    secure,
    sameSite,
    path: '/api/v1',
    maxAge: SESSION_TTL_SECONDS * 1000,
  };
}

function signSessionToken(user) {
  return jwt.sign(
    { role: user.role, sv: user.sessionVersion || 0 },
    getJwtSecret(),
    {
      subject: String(user._id),
      issuer: 'solarsense-api',
      audience: 'solarsense-web',
      expiresIn: SESSION_TTL_SECONDS,
      algorithm: 'HS256',
    },
  );
}

function verifySessionToken(token) {
  try {
    return jwt.verify(token, getJwtSecret(), {
      issuer: 'solarsense-api',
      audience: 'solarsense-web',
      algorithms: ['HS256'],
    });
  } catch {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Authentication is required.');
  }
}

function clearSessionCookie(res) {
  const { maxAge: _maxAge, ...options } = getSessionCookieOptions();
  res.clearCookie(SESSION_COOKIE_NAME, options);
}

module.exports = {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  assertAuthConfiguration,
  getSessionCookieOptions,
  signSessionToken,
  verifySessionToken,
  clearSessionCookie,
};

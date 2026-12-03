const express = require('express');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/auth.controller');
const authenticate = require('../middleware/authenticate');
const validateRequest = require('../middleware/validateRequest');
const requireTrustedOrigin = require('../middleware/requireTrustedOrigin');
const requireAuthDatabase = require('../middleware/requireAuthDatabase');
const asyncHandler = require('../utils/asyncHandler');
const { loginSchema, registerSchema } = require('../middleware/authValidation');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'LOGIN_RATE_LIMITED', message: 'Too many login attempts. Try again in 15 minutes.' },
  },
});
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'REGISTER_RATE_LIMITED', message: 'Too many registration attempts. Try again later.' },
  },
});

router.post('/login', requireTrustedOrigin, requireAuthDatabase, loginLimiter, validateRequest(loginSchema), asyncHandler(authController.login));
router.post('/register', requireTrustedOrigin, requireAuthDatabase, registerLimiter, validateRequest(registerSchema), asyncHandler(authController.register));
router.post('/logout', requireTrustedOrigin, asyncHandler(authController.logout));
router.get('/me', requireAuthDatabase, authenticate, asyncHandler(authController.me));

module.exports = router;

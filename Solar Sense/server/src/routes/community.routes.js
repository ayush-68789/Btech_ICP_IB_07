const express = require('express');
const rateLimit = require('express-rate-limit');
const validateRequest = require('../middleware/validateRequest');
const requireTrustedOrigin = require('../middleware/requireTrustedOrigin');
const asyncHandler = require('../utils/asyncHandler');
const communityController = require('../controllers/community.controller');
const { enquirySchema, newsletterSchema } = require('../middleware/communityValidation');

const router = express.Router();
const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, error: { code: 'FORM_RATE_LIMITED', message: 'Too many submissions. Please try again later.' } },
});

router.post('/enquiries', requireTrustedOrigin, publicFormLimiter, validateRequest(enquirySchema), asyncHandler(communityController.createEnquiry));
router.post('/newsletter', requireTrustedOrigin, publicFormLimiter, validateRequest(newsletterSchema), asyncHandler(communityController.subscribeNewsletter));

module.exports = router;

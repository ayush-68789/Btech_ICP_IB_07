const express = require('express');
const authenticate = require('../middleware/authenticate');
const requireAuthDatabase = require('../middleware/requireAuthDatabase');
const requireRole = require('../middleware/requireRole');
const validateRequest = require('../middleware/validateRequest');
const requireTrustedOrigin = require('../middleware/requireTrustedOrigin');
const { createUserSchema } = require('../middleware/authValidation');
const adminController = require('../controllers/admin.controller');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();
router.use(requireAuthDatabase, authenticate, requireRole('ADMIN'));

router.get('/users', asyncHandler(adminController.listUsers));
router.post('/users', requireTrustedOrigin, validateRequest(createUserSchema), asyncHandler(adminController.createUser));
// Access is protected now; settings themselves are intentionally deferred.
router.get('/settings', asyncHandler(adminController.settingsPlaceholder));

module.exports = router;

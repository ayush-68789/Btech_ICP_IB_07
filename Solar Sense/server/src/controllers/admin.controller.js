const bcrypt = require('bcrypt');
const User = require('../models/User');
const HttpError = require('../utils/HttpError');
const { toPublicUser, BCRYPT_ROUNDS } = require('./auth.controller');

function ensureAdmin(req) {
  if (!req.user || req.user.role !== User.ROLES.ADMIN) {
    throw new HttpError(403, 'FORBIDDEN', 'Administrator access is required.');
  }
}

exports.listUsers = async (req, res) => {
  ensureAdmin(req);
  const users = await User.find({}).sort({ role: 1, name: 1 });
  return res.json({ success: true, data: users.map(toPublicUser) });
};

exports.createUser = async (req, res) => {
  ensureAdmin(req);
  const { name, email, password, role } = req.validatedBody;
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await User.create({ name, email, passwordHash, role, isActive: true });
  return res.status(201).json({ success: true, data: { user: toPublicUser(user) } });
};

exports.settingsPlaceholder = async (req, res) => {
  ensureAdmin(req);
  return res.status(501).json({
    success: false,
    error: {
      code: 'NOT_IMPLEMENTED',
      message: 'Settings management is planned for a later phase.',
    },
  });
};

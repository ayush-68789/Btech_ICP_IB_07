const mongoose = require('mongoose');

const ROLES = Object.freeze({ ADMIN: 'ADMIN', SALES: 'SALES', CUSTOMER: 'CUSTOMER' });

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      unique: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, required: true, enum: Object.values(ROLES) },
    isActive: { type: Boolean, default: true, required: true },
    // Incrementing this revokes all of a user's existing session cookies.
    sessionVersion: { type: Number, default: 0, select: false },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.sessionVersion;
        delete ret.__v;
        return ret;
      },
    },
  },
);

const User = mongoose.model('User', userSchema);
User.ROLES = ROLES;

module.exports = User;

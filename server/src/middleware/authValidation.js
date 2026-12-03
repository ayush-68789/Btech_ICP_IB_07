const { z } = require('zod');

const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());
const password = z.string().min(1).max(72);

const loginSchema = z.object({ email, password }).strict();
const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email,
  password: z.string()
    .min(12, 'Password must be at least 12 characters.')
    .max(72, 'Password must not exceed bcrypt’s 72-byte limit.')
    .refine((value) => Buffer.byteLength(value, 'utf8') <= 72, 'Password must not exceed bcrypt’s 72-byte limit.'),
}).strict();
const createUserSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email,
  password: z.string()
    .min(12, 'Password must be at least 12 characters.')
    .max(72, 'Password must not exceed bcrypt’s 72-byte limit.')
    .refine((value) => Buffer.byteLength(value, 'utf8') <= 72, 'Password must not exceed bcrypt’s 72-byte limit.'),
  role: z.enum(['ADMIN', 'SALES']),
}).strict();

module.exports = { loginSchema, registerSchema, createUserSchema };

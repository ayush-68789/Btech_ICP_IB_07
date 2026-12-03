const { z } = require('zod');

const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());

const enquirySchema = z.object({
  submissionId: z.string().trim().min(8).max(80),
  fullName: z.string().trim().min(2).max(100),
  email,
  propertyType: z.enum(['home', 'business', 'housing-society', 'other']),
  city: z.string().trim().min(2).max(100),
  monthlyBill: z.number().min(0).max(10000000).optional(),
  message: z.string().trim().min(10).max(3000),
  contactConsent: z.literal(true),
}).strict();

const newsletterSchema = z.object({ email }).strict();

module.exports = { enquirySchema, newsletterSchema };

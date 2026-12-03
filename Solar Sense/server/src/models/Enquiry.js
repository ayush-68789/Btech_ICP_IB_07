const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  submissionId: { type: String, required: true, unique: true, maxlength: 80 },
  fullName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  propertyType: { type: String, required: true, enum: ['home', 'business', 'housing-society', 'other'] },
  city: { type: String, required: true, trim: true, maxlength: 100 },
  monthlyBill: { type: Number, min: 0, max: 10000000 },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
  contactConsent: { type: Boolean, required: true, default: false },
}, { timestamps: true });

module.exports = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);

const Enquiry = require('../models/Enquiry');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { memoryStore, getDatabaseStatus } = require('../config/db');

exports.createEnquiry = async (req, res) => {
  const data = req.validatedBody;
  const { isConnected } = getDatabaseStatus();

  if (isConnected) {
    const saved = await Enquiry.findOneAndUpdate(
      { submissionId: data.submissionId },
      { $setOnInsert: data },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
    );
    return res.status(201).json({ success: true, enquiryId: saved._id, storage: 'persistent' });
  }

  let saved = memoryStore.enquiries.find((item) => item.submissionId === data.submissionId);
  if (!saved) {
    saved = { id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, ...data, createdAt: new Date().toISOString() };
    memoryStore.enquiries.unshift(saved);
  }
  return res.status(201).json({ success: true, enquiryId: saved.id, storage: 'temporary' });
};

exports.subscribeNewsletter = async (req, res) => {
  const { email } = req.validatedBody;
  const { isConnected } = getDatabaseStatus();

  if (isConnected) {
    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) return res.status(409).json({ success: false, error: { code: 'ALREADY_SUBSCRIBED', message: 'This email is already subscribed.' } });
    const saved = await NewsletterSubscriber.create({ email });
    return res.status(201).json({ success: true, subscriberId: saved._id, storage: 'persistent' });
  }

  if (memoryStore.newsletterSubscribers.some((item) => item.email === email)) {
    return res.status(409).json({ success: false, error: { code: 'ALREADY_SUBSCRIBED', message: 'This email is already subscribed.' } });
  }
  const saved = { id: `news_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, email, createdAt: new Date().toISOString() };
  memoryStore.newsletterSubscribers.unshift(saved);
  return res.status(201).json({ success: true, subscriberId: saved.id, storage: 'temporary' });
};

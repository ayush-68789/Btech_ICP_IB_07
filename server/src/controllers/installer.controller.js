const { memoryStore, getDatabaseStatus } = require('../config/db');
const { Installer, QuoteRequest } = require('../models/Installer');

/**
 * Returns explicitly configured installers without inserting demo records.
 * GET /api/installers
 */
exports.getInstallers = async (req, res) => {
  try {
    const { isConnected } = getDatabaseStatus();

    if (isConnected) {
      const installers = await Installer.find();
      return res.json({ success: true, data: installers });
    } else {
      return res.json({ success: true, data: [] });
    }
  } catch (error) {
    console.error('Error fetching installers:', error);
    return res.json({ success: true, data: [] });
  }
};

/**
 * Stores a user quote request for a specific installer
 * POST /api/installers/quote-request
 */
exports.submitQuoteRequest = async (req, res) => {
  try {
    const {
      installerId,
      installerName,
      fullName,
      email,
      phone,
      city,
      systemSizeKW,
      estimatedCostRange,
      comments,
      reportId
    } = req.body;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone number are required.' });
    }

    const quoteData = {
      installerId: installerId || '',
      installerName: installerName || '',
      fullName,
      email,
      phone,
      city: city || 'Local Area',
      systemSizeKW: Number(systemSizeKW) || 0,
      estimatedCostRange: estimatedCostRange || '₹45,000 - ₹65,000',
      comments: comments || '',
      reportId: reportId || '',
      createdAt: new Date()
    };

    const { isConnected } = getDatabaseStatus();

    if (isConnected) {
      const quote = new QuoteRequest(quoteData);
      await quote.save();
    } else {
      memoryStore.quotes.push({ id: 'quote_' + Date.now(), ...quoteData });
    }

    return res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully. An advisor will contact you shortly.',
      data: quoteData
    });
  } catch (error) {
    console.error('Error submitting quote request:', error);
    return res.status(500).json({ error: 'Failed to submit quote request.' });
  }
};

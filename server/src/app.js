const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');

const solarRoutes = require('./routes/solar.routes');
const financialRoutes = require('./routes/financial.routes');
const reportRoutes = require('./routes/report.routes');
const installerRoutes = require('./routes/installer.routes');
const assistantRoutes = require('./routes/assistant.routes'); 
const { getDatabaseStatus } = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const adminRoutes = require('./routes/admin.routes');
const communityRoutes = require('./routes/community.routes');
const authenticate = require('./middleware/authenticate');
const errorHandler = require('./middleware/errorHandler');
const HttpError = require('./utils/HttpError');
const { isTrustedOrigin } = require('./security/origins');

const app = express();

// Render (and most PaaS proxies) forwards client IPs via X-Forwarded-For.
// express-rate-limit refuses to run behind a proxy unless this is set.
app.set('trust proxy', 1);

// ==========================================
// 1. HTTP Security Headers (Helmet)
// ==========================================
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", 'https://cdn.jsdelivr.net'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://unpkg.com'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:', 'http:', 'https://*.google.com', 'https://*.googleapis.com'],
        connectSrc: ["'self'", 'https:', 'http://localhost:5000', 'http://localhost:5173', 'https://*.arcgisonline.com', 'https://server.arcgisonline.com', 'https://services.arcgisonline.com', 'https://*.tile.openstreetmap.org', 'https://*.google.com', 'https://*.googleapis.com', 'https://photon.komoot.io'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"]
      }
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

// ==========================================
// 2. Hardened CORS Configuration
// ==========================================
app.use(
  cors({
    origin: (origin, callback) => {
      try {
        if (isTrustedOrigin(origin)) return callback(null, true);
        return callback(new HttpError(403, 'ORIGIN_NOT_ALLOWED', 'This request origin is not allowed.'));
      } catch (error) {
        return callback(error);
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400
  })
);

// ==========================================
// 3. Rate Limiters (DDoS & Brute Force Defense)
// ==========================================
// Global API Limiter: 300 requests per 15 minutes per IP
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP. Please try again in 15 minutes.' }
});
app.use('/api', globalLimiter);

// AI Assistant Limiter: 45 queries per 15 minutes to prevent API quota drain
const aiAssistantLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 45,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Solar AI Assistant query limit reached. Please wait a few minutes before asking more questions.' }
});
app.use('/api/assistant', aiAssistantLimiter);

// ==========================================
// 4. Body Parsing
// ==========================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Health Check & System Info
app.get('/api/health', (req, res) => {
  const dbStatus = getDatabaseStatus();
  return res.json({
    status: 'online',
    service: 'SolarSense Hardened API Engine',
    version: '1.0.0',
    mode: 'consumption-first',
    database: dbStatus.mode,
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/solar', authenticate, solarRoutes);
app.use('/api/financial', authenticate, financialRoutes);
app.use('/api/reports', authenticate, reportRoutes);
app.use('/api/installers', authenticate, installerRoutes);
app.use('/api/assistant', authenticate, assistantRoutes);

// ==========================================
// 5. Optional static frontend (single-service Render deploy)
// Serves client/dist when it exists (copied in at build time).
// API routes + /api/health above take precedence.
// ==========================================
const clientDistCandidates = [
  // Standard single-service layout: server/ and client/ are siblings
  path.join(__dirname, '..', '..', 'client', 'dist'),
  // Fallback if built files are copied into the server package
  path.join(__dirname, '..', 'public'),
];

const clientDistDir = clientDistCandidates.find(
  (dir) => fs.existsSync(dir) && fs.existsSync(path.join(dir, 'index.html'))
);

if (clientDistDir) {
  app.use(express.static(clientDistDir, { maxAge: '1d', index: false }));
  // SPA fallback — any non-/api GET serves index.html.
  // NOTE: plain middleware (no '*' route pattern) so this works on
  // Express 4 and Express 5 (path-to-regexp v8 rejects '*' strings).
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(clientDistDir, 'index.html'));
  });
  console.log(`🖥️  Serving frontend static build from: ${clientDistDir}`);
}

// 404 Handler (API + unmatched routes when no static build is present)
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      success: false,
      error: { code: 'NOT_FOUND', message: `Route ${req.originalUrl} not found on SolarSense server.` },
    });
  }
  if (clientDistDir) {
    return res.sendFile(path.join(clientDistDir, 'index.html'));
  }
  res.status(404).json({ error: `Route ${req.originalUrl} not found on SolarSense server.` });
});

// Centralized JSON error shape for middleware, validation and unexpected errors.
app.use(errorHandler);

module.exports = app;

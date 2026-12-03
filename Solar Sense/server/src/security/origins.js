const DEFAULT_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:5000',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
];

function getAllowedOrigins() {
  const configured = process.env.ALLOWED_ORIGINS;
  const origins = configured
    ? configured.split(',').map((origin) => origin.trim()).filter(Boolean)
    : DEFAULT_ORIGINS;

  if (origins.includes('*')) {
    throw new Error('ALLOWED_ORIGINS must list explicit origins when cookie authentication is enabled.');
  }

  return new Set(origins);
}

function isTrustedOrigin(origin) {
  if (!origin) return true;
  if (getAllowedOrigins().has(origin)) return true;

  // Keep convenient local Vite ports in development without allowing
  // arbitrary HTTPS sites to send credentialed requests in production.
  if (process.env.NODE_ENV !== 'production') {
    try {
      const url = new URL(origin);
      return ['localhost', '127.0.0.1'].includes(url.hostname) && url.protocol === 'http:';
    } catch {
      return false;
    }
  }

  return false;
}

module.exports = { getAllowedOrigins, isTrustedOrigin };

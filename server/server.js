require('dotenv').config();
const app = require('./src/app');
const { connectDB } = require('./src/config/db');
const { assertAuthConfiguration } = require('./src/services/authTokens');

const PORT = process.env.PORT || 5000;

async function startServer() {
  assertAuthConfiguration();
  // Connect to Database or initialize in-memory store
  await connectDB();

  app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`☀️  SolarSense Server running on http://localhost:${PORT}`);
    console.log(`📡 API Endpoints available at http://localhost:${PORT}/api`);
    console.log(`===============================================`);
  });
}

startServer();

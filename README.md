# SolarSense

SolarSense is a full-stack solar planning and feasibility platform. It sizes a rooftop solar system from electricity consumption and coverage goals, checks the available roof area on a satellite map, and presents estimated financial outcomes. The interface uses a sky-led palette with deep-green primary actions and amber solar highlights.

## Repository layout

```text
client/                 React + Vite application
server/                 Express API, MongoDB models and tests
docs/                   Architecture/API and deployment guides
README.md               Project overview and quick start
.env.example            Local environment variable template
render.yaml             Single-service and split-service deployment options
CONTRIBUTING.md         Contribution workflow
SECURITY.md             Security reporting guidance
```

## Features

- Consumption and electricity-bill based solar estimates with configurable tariffs
- 50%, 75%, 100%, and custom coverage targets
- System sizing, generation estimates, panel count, and live panel specification changes
- Satellite imagery, roof polygon drawing, Turf.js area calculation, and roof feasibility checks
- Savings, payback, loan/EMI, weather, and generation reports
- Groq-powered solar assistant with a local fallback when Groq is unavailable
- Installer directory and quote request flow`r`n- Company information, solar study articles, and public contact/newsletter forms
- English and Hindi UI
- Customer registration and login with bcrypt password hashes, JWT HttpOnly cookies, and Admin/Sales authorization

Estimates are planning guidance. Site conditions, utility tariffs, local rules, equipment, and installer quotes should be confirmed before purchase or installation.

## Quick start

Requirements: Node.js 20+ and npm. MongoDB is needed for persistent accounts and reports.

1. Configure the API environment:

   ```powershell
   cd server
   npm install
   Copy-Item ..\.env.example .env
   ```

2. Edit `server/.env`. Set a private `JWT_SECRET` of at least 32 characters and a reachable `MONGODB_URI`. `GROQ_API_KEY` is optional and must stay server-side.

3. Start the API:

   ```powershell
   npm run dev
   ```

4. In a second terminal, install and start the web app:

   ```powershell
   cd client
   npm install
   npm run dev
   ```

Open `http://localhost:5173`. Vite forwards `/api` requests to the API at `http://localhost:5000`.

## Accounts

There are no demo or seeded accounts. Public registration creates a Customer account; it cannot grant Admin or Sales privileges. Admins can create team accounts from the protected Admin workspace. A trusted operator must provision the first Admin account in MongoDB; this repository does not currently include an initial-admin setup command. See [the deployment guide](docs/DEPLOYMENT.md) for account and environment details.

## Documentation

- [Architecture, access rules, and API reference](docs/ARCHITECTURE.md)
- [Local setup, environment, testing, and deployment](docs/DEPLOYMENT.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security reporting](SECURITY.md)

## Build and tests

```bash
cd client
npm run build

cd ../server
npm test
```

## Solar sizing assumptions

The default planning model uses an annual yield factor of 1,650 kWh/kW/year and a system performance ratio of 80%. Roof space and financial values are estimates. See the sizing and financial services under `server/src/services/` for the calculation logic and defaults.

## Deployment

`render.yaml` provides a single-service setup that builds the client and serves it from Express, plus a commented split-service option. Configure secrets such as `JWT_SECRET`, `MONGODB_URI`, and optional `GROQ_API_KEY` in the deployment platform. Do not commit `.env` files or put server secrets in `VITE_` variables. Follow [the deployment guide](docs/DEPLOYMENT.md) for same-origin and split-origin cookie settings.


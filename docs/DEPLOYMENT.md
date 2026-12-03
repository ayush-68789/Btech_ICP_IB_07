# Development and deployment

## Requirements

- Node.js 20 or later and npm
- MongoDB for persistent accounts, reports, and community form submissions (MongoDB Atlas or local MongoDB)
- A Groq API key only if live Groq responses are desired; the assistant has a local fallback

## Local development

From the repository root, install and start the API:

```bash
cd server
npm install
Copy-Item ..\.env.example .env # PowerShell; edit .env before starting
npm run dev
```

In a second terminal, install and start the client:

```bash
cd client
npm install
npm run dev
```

The client is at `http://localhost:5173`; the API is at `http://localhost:5000`. Vite proxies `/api` to the local API. The API loads environment values from `server/.env`.

Set at least:

```dotenv
NODE_ENV=development
PORT=5000
JWT_SECRET=<a private random secret of at least 32 characters>
MONGODB_URI=<your MongoDB connection string>
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5000
AUTH_COOKIE_SAME_SITE=lax
GROQ_API_KEY=<optional private Groq key>
GROQ_MODEL=llama-3.3-70b-versatile
```

`VITE_API_URL` is a build-time client setting, not a server secret. Leave it empty for a same-origin deployment. For a split deployment, set it to the backend origin (without a trailing `/api`) before building the client. Never put `GROQ_API_KEY`, `JWT_SECRET`, or database credentials in a `VITE_` variable.

## Accounts and database

There are no seeded accounts. Public registration creates a Customer account only. Admin and Sales accounts are created from the Admin workspace after an Admin has been provisioned. The first Admin must be established by a trusted operator in the database; the project does not currently include a bootstrap-admin command. Use a bcrypt hash for `passwordHash`, never a plaintext password.

The server can start in in-memory mode when MongoDB is unavailable, but that mode is temporary and does not support account login/registration. Use a reachable MongoDB instance for authentication, persistent reports and community submissions, and production deployments. Do not rely on in-memory mode for production data.

## Build and checks

```bash
# Client production build
cd client
npm run build

# Backend test suite
cd ../server
npm test
```

The server's `build` script also installs and builds the client. For CI, prefer installing dependencies from the checked-in lockfiles and running the client build and backend test suite separately.

## Render deployment

`render.yaml` configures a single web service rooted at the repository root. It installs both lockfiles, builds the Vite client, and starts Express; Express serves `client/dist` when present. Configure these secrets in the Render dashboard:

- `JWT_SECRET`: private random value, at least 32 characters
- `MONGODB_URI`: persistent MongoDB connection string
- `GROQ_API_KEY`: optional; omit to use the local fallback

For the single-service deployment, the browser and API share an origin, so leave `VITE_API_URL` unset and use the default `AUTH_COOKIE_SAME_SITE=lax`. If using the split deployment in `render.yaml`, set the frontend's `VITE_API_URL` to the API origin, list the exact frontend origin in the server's `ALLOWED_ORIGINS`, and use `AUTH_COOKIE_SAME_SITE=none` over HTTPS. The server rejects `SameSite=None` outside production HTTPS.

After deploy, verify `/api/health`, then check login and registration against the configured MongoDB. Environment values and provider keys should be configured as platform secrets and never committed.


Contact enquiries and newsletter subscriptions require MongoDB for durable storage. The current newsletter endpoint records subscriptions but does not send confirmation or campaign email.


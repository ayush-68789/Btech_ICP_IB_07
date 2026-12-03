# Architecture and API

## System overview

SolarSense is a React single-page application and an Express API. The client and server live in sibling folders so each can be developed and deployed independently, or built together as one Render web service.

```text
Browser
  ├── React + Vite client
  │     ├── EstimationContext: consumption, target, panel and roof workflow
  │     ├── Leaflet + Turf.js: roof drawing and area checks
  │     └── API client: same-origin `/api` requests or `VITE_API_URL`
  └── Express server
        ├── /api/v1/auth and /api/v1/admin
        ├── solar, financial, reports, installer, community and assistant APIs
        ├── MongoDB/Mongoose persistence with a limited in-memory fallback
        └── Groq adapter kept on the server
```

## Request flow

1. Vite serves the browser application. In the single-service deployment, Express serves `client/dist` after the API and health routes.
2. The estimation wizard records consumption and coverage goals, sizes a system, checks a roof polygon, selects a panel, and shows financial results.
3. The client sends API requests through `client/src/services/api.js`. The API base URL is configurable with `VITE_API_URL`.
4. Express routes validate request bodies where schemas are defined, call controllers, and pass errors to the centralized error handler.
5. Controllers own request authorization and persistence decisions; shared middleware enforces authentication, trusted origins, role checks, and database availability.

## Authentication and authorization

- Passwords are hashed with bcrypt and stored as `passwordHash`; response serializers omit password fields.
- Session JWTs are stored in an HttpOnly cookie scoped to `/api/v1`. The browser cannot read the token from JavaScript.
- `POST /api/v1/auth/register` creates a `CUSTOMER` account. Public registration cannot assign Admin or Sales roles.
- `POST /api/v1/admin/users` is Admin-only and is the supported API for creating Admin and Sales accounts. The first Admin must be provisioned by an operator using the database; no demo accounts are seeded.
- Only `/`, `/login`, and `/register` are public application pages. All other pages require a signed-in user; Admin and Sales workspaces also enforce their assigned roles.
- Solar, financial, report, installer, and assistant APIs require an authenticated session. Community enquiry/newsletter forms and the health check remain public. Backend middleware is authoritative; client route protection is an additional access gate.
- Login and registration are rate limited. Authentication requires MongoDB; the general in-memory data fallback is not used for accounts.

## API surface

| Method | Path | Purpose | Access |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Register a customer account and start a session | Public, rate limited |
| `POST` | `/api/v1/auth/login` | Start a session | Public, rate limited |
| `POST` | `/api/v1/auth/logout` | Clear the session cookie | Public |
| `GET` | `/api/v1/auth/me` | Return the current safe user profile | Authenticated |
| `GET` | `/api/v1/admin/users` | List team accounts | Admin |
| `POST` | `/api/v1/admin/users` | Create an Admin or Sales account | Admin |
| `GET` | `/api/v1/admin/settings` | Protected placeholder; settings are deferred | Admin |
| `POST` | `/api/solar/consumption` | Estimate consumption from submitted values | Authenticated |
| `POST` | `/api/solar/sizing` | Size a system for a target | Authenticated |
| `POST` | `/api/solar/verify-roof` | Compare usable roof area with requirements | Authenticated |
| `POST` | `/api/solar/refine-panel` | Recalculate with panel specifications | Authenticated |
| `GET` | `/api/solar/panels` | Return the panel catalog | Authenticated |
| `POST` | `/api/financial/calculate` | Calculate savings and payback estimates | Authenticated |
| `POST` | `/api/assistant/chat` | Ask the solar assistant | Authenticated; Groq is optional |
| `GET`, `POST` | `/api/reports` | List or save feasibility reports | Authenticated |
| `GET` | `/api/reports/:id` | Fetch a saved report | Authenticated |
| `GET` | `/api/installers` | List active installer listings | Authenticated |
| `POST` | `/api/installers/quote-request` | Submit a quote request | Authenticated |
| `POST` | `/api/community/enquiries` | Submit a contact enquiry | Public, rate limited |
| `POST` | `/api/community/newsletter` | Subscribe to the newsletter | Public, rate limited |
| `GET` | `/api/health` | Health and database mode check | Public |

All API responses use JSON. Request validation and error response conventions are implemented in `server/src/middleware/validateRequest.js` and `server/src/middleware/errorHandler.js`.

## AI integration

The assistant calls Groq from `server/src/services/aiService.js`. `GROQ_API_KEY` must only be set on the server. The client never receives the key. When no key is configured or Groq is unavailable, the service uses its local solar-advisor fallback.

## Main code locations

- `client/src/pages/`: route-level screens
- `client/src/components/`: estimation, mapping, reports, assistant and installer UI
- `client/src/context/`: authentication, estimation and language state
- `server/src/routes/`: HTTP route registration
- `server/src/controllers/`: API request handling
- `server/src/models/`: Mongoose data models
- `server/src/middleware/`: authentication, validation and error handling
- `server/src/services/`: solar, financial, authentication and AI logic
- `server/test/`: Node test runner suites


Community form submissions are persisted in MongoDB when configured; the in-memory fallback is temporary and is cleared when the server restarts. Newsletter subscriptions are recorded only; email delivery is not configured in this phase.


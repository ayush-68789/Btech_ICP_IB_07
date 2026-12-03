# SolarSense team prompts (4 members)

Use these prompts to divide work across the existing SolarSense project. The codebase already includes the features listed below; extend and improve them in place instead of recreating them. Work on separate branches, coordinate shared files before editing, and keep `client/` and `server/` at the repository root. Do not add a duplicate `Solar Sense/` or `SolarSys/` project directory.

## Shared project rules

- Keep the sky, deep-green, amber, white, and dark-text brand palette already used by the app.
- Preserve working estimation, authentication, report, and Groq assistant behavior.
- Keep secrets such as `GROQ_API_KEY`, `JWT_SECRET`, and MongoDB credentials on the server only.
- Public registration must create Customer accounts only. Do not add seeded accounts or let public users choose privileged roles.
- `/`, `/login`, and `/register` are the public application pages. Protect other app pages; keep Admin and Sales role checks enforced on the server.
- Do not implement a CRM unless the project owner requests it.
- Run the client build and the relevant server tests before handing off. Describe any unfinished work accurately.

## Member 1 — Public website, design, and navigation

> Work on the SolarSense public website and visual system in the existing root `client/` project. The current implementation includes the home page, responsive navigation and footer, About, Contact, Studies, and solar study detail pages; testimonials/newsletter UI; and English/Hindi language support. Improve usability, responsive layouts, accessibility, content quality, and consistency with the established sky/deep-green/amber palette. Keep `/` as the public landing page and route feature CTAs through the existing navigation so protected features require sign-in. Do not create another project folder or duplicate existing pages. Coordinate before changing `client/src/App.jsx`, which owns shared route and authentication behavior. Verify with `npm run build` from `client/` and report files changed.

**Primary files:** `client/src/pages/Home.jsx`, `About.jsx`, `Contact.jsx`, `Studies.jsx`, `SolarStudyPage.jsx`, `client/src/components/layout/Navbar.jsx`, `Footer.jsx`, `client/src/components/community/`, `client/src/context/LanguageContext.jsx`, and `client/src/index.css`.

## Member 2 — Solar estimate and roof mapping

> Own the solar feasibility workflow in the existing SolarSense project. The app already accepts monthly/annual usage or an electricity bill, supports custom tariffs and 50%, 75%, 100%, or custom target coverage, sizes the system, calculates required generation/capacity/panel count, and uses a satellite map with roof polygon drawing, Turf.js area calculation, and roof feasibility checks. Maintain dynamic recalculation when panel specifications change. Keep estimation values in the existing context so savings, report data, and assistant context survive wizard step changes. Ensure each wizard stage opens at the top of the page and does not discard AI conversation history when returning to the report stage. Do not change authentication or shared API behavior without coordinating with the owners of those areas. Validate solar calculations with the existing server tests and build the client.

**Primary files:** `client/src/pages/Estimate.jsx`, `client/src/components/layout/StepWizardBar.jsx`, `client/src/components/consumption/`, `client/src/components/map/`, `client/src/components/panels/`, `client/src/context/EstimationContext.jsx`, `server/src/controllers/solar.controller.js`, `server/src/routes/solar.routes.js`, `server/src/services/solarCalcEngine.js`, and `server/test/solarCalcEngine.test.js`.

## Member 3 — Authentication, authorization, and workspaces

> Own account access and protected workspaces. The current implementation includes Customer registration and sign-in/out using bcrypt password hashes and JWTs in secure HttpOnly cookies; Admin and Sales roles; Admin-managed team account creation; protected Admin/Sales dashboards; and route guards so only `/`, `/login`, and `/register` are public app pages. Keep authentication checks authoritative on the backend, protect feature APIs from anonymous requests, preserve role checks, enforce the 8-character minimum and bcrypt's 72-byte maximum, and never return password hashes. Make unauthenticated visitors who request a private page sign in and then return to that page when their role allows it. Do not add seeded/demo accounts or expose privileged role selection at public signup. Add or update security tests for denied access, inactive users, and safe response payloads.

**Primary files:** `client/src/App.jsx`, `client/src/pages/LoginPage.jsx`, `client/src/pages/TeamDashboard.jsx`, `client/src/context/AuthContext.jsx`, `server/src/models/User.js`, `server/src/controllers/auth.controller.js`, `server/src/routes/auth.routes.js`, `server/src/routes/admin.routes.js`, `server/src/middleware/authenticate.js`, `requireRole.js`, `authValidation.js`, `server/src/services/authTokens.js`, and `server/test/auth.test.js`.

## Member 4 — Backend APIs, reports, installers, and Groq assistant

> Own the supporting backend services and their client integrations. Existing features include financial savings/payback calculations; report save/list/share and 25-year projections; installer listings and quote requests; weather/solar metrics; community enquiry and newsletter APIs; and a Groq-powered solar assistant with a local fallback. Keep validation and centralized errors consistent, preserve report ownership and safe access, protect operational APIs with authentication, and keep the Groq key server-side. Do not replace Groq with Gemini or expose secrets through Vite variables. Coordinate edits to `server/src/app.js` and `client/src/services/api.js` before changing shared route mounts or client API configuration. Do not add seeded content presented as real customer counts, testimonials, or reviews. Run affected server tests and the client production build.

**Primary files:** `server/src/controllers/financial.controller.js`, `report.controller.js`, `installer.controller.js`, `assistant.controller.js`, `community.controller.js`, related `server/src/routes/`, `server/src/models/Report.js`, `Installer.js`, `Enquiry.js`, `NewsletterSubscriber.js`, `server/src/services/aiService.js`, `costEstimator.js`, `client/src/components/report/`, `client/src/components/installers/`, `client/src/components/assistant/AIAssistantWidget.jsx`, `client/src/services/api.js`, and relevant files under `server/test/`.

## Shared handoff checklist

1. Pull the latest `main` before starting and branch from it.
2. Keep edits within your assigned area; coordinate any shared-file change with its owner.
3. Reuse the existing API, context, validation, and error-handling patterns.
4. Run `npm run build` in `client/` and the relevant `npm test` checks in `server/`.
5. Summarize behavior, modified files, verification results, and any limitations in the pull request.

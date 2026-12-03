# Contributing to SolarSense

Thanks for helping improve SolarSense. The repository has two applications: `client/` (React + Vite) and `server/` (Express + MongoDB), with project documentation under `docs/`.

## Set up locally

Follow the [development and deployment guide](docs/DEPLOYMENT.md) to configure Node.js, environment variables, MongoDB, and both applications.

## Branch and commit

Create a descriptive feature branch from `main`, for example:

```bash
git switch -c feat/roof-assessment-improvements
```

Use concise commits describing the change:

```bash
git commit -m "Fix roof area calculation for narrow polygons"
```

## Before opening a pull request

- Run `npm run build` in `client/` for frontend changes.
- Run `npm test` in `server/` for backend changes.
- Update documentation when behavior, setup, API contracts, or environment variables change.
- Keep credentials, `.env` files, database dumps, dependency folders, and build artifacts out of commits.
- Describe the behavior changed and the checks you ran in the pull request.

## Pull requests

Open a pull request against `main`. Keep the change focused, explain how to verify it, and include screenshots for visible UI changes where useful. Link any related issue and respond to review feedback.

For security-sensitive reports, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

# Architecture Overview

## Repository style
This project uses a monorepo-style structure. Frontend, backend, documentation, and tests have separate boundaries.

## Boundaries
- `client/`: semantic UI, styles, client-side API requests, accessible loading/error states.
- `server/`: HTTP routes, validation, business rules, and data access.
- `docs/`: audit report, worksheet, evidence, and architecture decisions.
- `tests/`: automated tests and manual accessibility test plans.

The browser client communicates with the server through HTTP APIs. It must not access the server database directly.

## First vertical feature slice: Accessible public service directory
1. Server exposes `GET /api/services`.
2. Each service has `id`, `name`, `description`, and `href`.
3. Client fetches the records and renders semantic headings and a list of links.
4. Search input has an associated label.
5. Keyboard focus is visible; loading, empty, and error states are announced/readable.

## Local setup
Prerequisites: Git and Node.js 20+.

This repository is a setup-ready project skeleton, not a deployed application. Select a frontend/backend framework before adding dependencies. Keep separate package manifests under `client/` and `server/`.

## Target used for the baseline
Government of Tamil Nadu State Portal: https://www.tn.gov.in/

The audit report separates the portal's published accessibility claims from findings verified by hands-on testing. Do not treat a checkpoint as a defect until reproduced.

## Future architecture decisions
- Frontend framework and build tool.
- Backend framework and API conventions.
- Data store and migration strategy.
- Authentication/authorization, if required.
- Test framework and CI.
- Deployment platform and environment configuration.

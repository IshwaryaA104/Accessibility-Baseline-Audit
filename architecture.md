# Architecture Overview

## Architectural style
This repository uses a simple monorepo layout. Frontend and backend code live in separate top-level directories, while shared project documentation and tests live alongside them.

## Boundaries
- `client/`: user interface, page components, styles, browser-side API calls.
- `server/`: HTTP routes, request validation, business logic, and data access.
- `docs/`: audit findings, evidence references, architecture decisions, and setup notes.
- `tests/`: automated tests and manual test plans.

The client must not access the server's database directly. It communicates with the server through documented HTTP endpoints. The server owns validation and data access.

## First vertical feature slice: accessible service directory
- API: `GET /api/services`
- Response: JSON array of service records (`id`, `name`, `description`, `href`).
- UI: semantic page heading, labelled search field, list of service links, visible keyboard focus.
- Acceptance checks:
  - All controls are reachable using Tab and Shift+Tab.
  - Focus is visible.
  - Search field has a programmatic label.
  - Links have meaningful accessible names.
  - API errors are communicated to users in text.

## Local setup
Prerequisites: Git and Node.js 20 or newer.

The client and server are intentionally lightweight placeholders. Add the chosen framework and dependencies when implementing the first feature slice. Keep separate package manifests in `client/` and `server/` if using Node.js tooling.

## Future decisions to record
- Frontend framework and build tool.
- Backend framework and API conventions.
- Data store and migration strategy.
- Authentication and authorization requirements.
- Test framework and CI workflow.
- Deployment platform and environment configuration.

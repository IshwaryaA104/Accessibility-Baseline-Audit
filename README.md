# Accessibility Baseline & Repository Architecture Audit

A starter monorepo for documenting an accessibility baseline audit and establishing a maintainable full-stack project foundation.

## Project status
- Repository structure: prepared.
- Audit worksheet and report: prepared as templates.
- Actual Lighthouse and keyboard test evidence: **must be collected by running the checks on the selected live website**. No audit scores or findings are fabricated in this repository.

## Repository structure
```text
accessibility-audit/
├── client/                 # Frontend application
├── server/                 # Backend API
├── docs/
│   ├── audit-report.md     # Findings and remediation plan
│   ├── architecture.md     # Boundaries and local setup
│   ├── accessibility-audit.csv
│   └── evidence/           # Add genuine screenshots here
├── tests/                  # Test plans and future automated tests
└── README.md
```

## Requirements
- Git
- Node.js 20+ (for the starter client/server scripts)
- Google Chrome (for Lighthouse and keyboard checks)

## Local setup
This is a project foundation, not a complete production application.

1. Clone the repository.
2. Open a terminal in the repository root.
3. Open `client/README.md` and `server/README.md` for the starter boundaries.
4. Follow `docs/architecture.md` before adding the first feature.

## First vertical feature slice
The first planned slice is an **accessible service directory**:
1. Client displays a list of public services with semantic HTML.
2. Server exposes `GET /api/services`.
3. Client fetches the list and renders it with keyboard-accessible controls.
4. Tests cover API response shape and basic accessibility expectations.

## Audit workflow
1. Choose one public-facing service website and record its exact URL and test date in `docs/audit-report.md`.
2. Run Chrome Lighthouse with the Accessibility category selected.
3. Perform a keyboard-only pass using Tab, Shift+Tab, Enter, and Space.
4. Record only issues you actually observe in `docs/accessibility-audit.csv`.
5. Save screenshots of the Lighthouse report and relevant page states in `docs/evidence/`.
6. Update the report with evidence filenames, impact, priority, and remediation.

## Evidence integrity
Do not submit placeholder evidence as completed audit proof. Replace the pending items with your own screenshots and verified observations before submitting.

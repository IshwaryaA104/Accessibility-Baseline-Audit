# Dynamic JavaScript DOM Logic & RESTful API Client

## Demo
A product explorer powered by the public DummyJSON REST API.

## Run locally
Because this project uses JavaScript ES modules, do not open `index.html` directly with `file://`.
From the `client/src` folder, run a local static server, for example:
- VS Code: install/use Live Server and open `index.html`
- Python: `python -m http.server 5500` then visit `http://localhost:5500`

## Features
- `js/api.js`: async/await fetch functions for products and categories.
- `js/app.js`: live search with debounce, category tabs, sorting, DOM rendering and localStorage state.
- Loading skeletons, accessible status/error banner, retry button and empty state.
- Saved products and sort preference persist in localStorage.
- Responsive layout for mobile, tablet and desktop.

## API
DummyJSON endpoints: `/products`, `/products/search?q=...`, `/products/category-list`, and `/products/category/{slug}`.
Internet access is required for live data.

## Proof checklist
- [ ] Search updates results without page reload.
- [ ] Category tabs filter products.
- [ ] Sorting changes product order.
- [ ] Saved item count persists after refresh.
- [ ] Loading skeleton appears while fetching.
- [ ] Error banner and Retry control work when the API is unavailable.
- [ ] Capture browser screenshots and add them to `docs/evidence/` in the main repository.

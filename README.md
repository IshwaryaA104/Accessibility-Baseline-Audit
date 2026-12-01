# NovaCart — Production Capstone Project

A responsive e-commerce storefront capstone built with semantic HTML, modern CSS and vanilla JavaScript. It demonstrates a catalog, simulated sign-in, product CRUD, shopping cart and persistent browser state.

## Features
- Responsive storefront for mobile, tablet and desktop.
- Product catalog with live search, category filtering and sorting.
- Demo authentication simulation (email + minimum-length password).
- Product CRUD: create, read, update and delete.
- Shopping cart with quantity controls and total calculation.
- `localStorage` persistence for products, cart and demo user session.
- Accessible labels, focus indicators, dialog forms and status messages.
- No build step or third-party package required.

## Architecture
```text
novacart-capstone/
├── index.html       # Semantic page structure and dialogs
├── style.css        # Responsive design system and component styles
├── app.js           # UI state, events, CRUD, cart and localStorage
├── README.md        # Setup, features and deployment notes
└── docs/
    └── architecture.md
```

## Run locally
1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Start a local static server (VS Code Live Server is suitable).
4. Open the local URL shown by the server.

You can also run `python -m http.server 5500` from the project folder and visit `http://localhost:5500`.

## Demo sign-in
Choose **Sign in**, enter any valid email and a password of at least four characters. This is a front-end simulation only. It does not verify identities or protect admin operations from a technically capable user.

## Data and security limitations
This capstone uses `localStorage`; data is local to the current browser and is not shared across devices. Demo authentication is not secure authentication. Do not enter a real password. No payment processing or real orders are implemented. A real production commerce service would require a backend, secure authentication, server-side authorization, database, validation, HTTPS and a compliant payment provider.

## Deploy to Netlify
1. Push the project files to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select the repository.
4. Set the publish directory to `.` (root); no build command is required.
5. Deploy the site and copy the generated public URL.

## Deploy to Vercel
1. Import the GitHub repository into Vercel.
2. Select **Other** as the framework preset.
3. Leave build command blank and set output directory to `.`.
4. Deploy and copy the public URL.

## Final verification checklist
- [ ] Demo sign-in and sign-out work.
- [ ] Search, category filtering and sorting work.
- [ ] Add, edit and delete products work after demo sign-in.
- [ ] Cart quantity, remove and total work.
- [ ] Refresh the page and verify products/cart remain saved.
- [ ] Test mobile width (320px) and desktop width (1440px).
- [ ] Deploy and verify the public URL in a private/incognito window.

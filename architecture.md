# Architecture

```mermaid
flowchart TD
  U[User] --> H[index.html]
  H --> C[style.css]
  H --> A[app.js]
  A --> E[DOM events and rendering]
  A --> S[Application state]
  S <--> L[(localStorage)]
  E --> P[Product catalog and cart]
```

- `index.html`: semantic structure, navigation, product catalog and dialog forms.
- `style.css`: responsive layout, design tokens, component styling and focus states.
- `app.js`: state management, event handling, product CRUD, cart operations and persistence.
- `localStorage`: browser-local persistence for demo products, cart and simulated session.

SpongeBiz (React + TypeScript + Tailwind + Cypress)

A small starter project with:

Landing page

About page (services in detail)

Contact page (form + validation)

Navbar navigation (React Router)

Floating Instagram + WhatsApp buttons

Sponge-inspired animated background on every page (abstract — not a copyrighted character)

✅ Cypress testing (E2E + Component)

Run it locally

Install dependencies

npm install


Start dev server

npm run dev


Open the URL shown in the terminal (usually http://localhost:5173)

Cypress (already installed)
1) Open Cypress Runner (GUI)

Make sure the dev server is running (npm run dev), then open Cypress:

npx cypress open


Choose E2E Testing, select a browser, and run your tests.

2) Run Cypress in terminal (headless)

(Useful for CI/CD)

npx cypress run

Recommended Cypress setup (baseUrl)

In cypress.config.ts, make sure your baseUrl points to your Vite dev server:

import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    setupNodeEvents(on, config) {
      return config;
    },
  },

  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
  },
});


Now you can do:

cy.visit("/contact");

Example E2E test (smoke test)

Create: cypress/e2e/smoke.cy.ts

describe("SpongeBiz smoke test", () => {
  it("loads the home page", () => {
    cy.visit("/");
    cy.contains("SpongeBiz").should("be.visible"); // update text if your heading differs
  });
});


Run it in the Cypress UI (E2E runner).

POM tip (for stable selectors)

For Cypress tests, use data-cy attributes in your UI, e.g.:

<input data-cy="fullName" />
<button data-cy="sendBtn">Send message</button>


This keeps tests stable even if styling/classes change.

Customize the social links

Edit this file:

src/components/FloatingButtons.tsx

Replace:

instagramUrl

whatsappUrl (use your real WhatsApp number in wa.me format)

If you paste your current package.json, I can also add clean scripts like:

npm run cy:open

npm run cy:run

npm run test:e2e

## Build for production

```bash
npm run build
npm run preview
```

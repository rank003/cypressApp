# SpongeBiz (React + TypeScript + Tailwind + Cypress)

A small starter project with:

- ✅ **Landing page**
- ✅ **About page** (services in detail)
- ✅ **Contact page** (form + validation)
- ✅ **Navbar navigation** (React Router)
- ✅ **Floating Instagram + WhatsApp buttons**
- ✅ **Sponge-inspired animated background** on every page *(abstract — not a copyrighted character)*
- ✅ **Cypress testing** (E2E + Component)

---

## 🚀 Run it locally

### 1) Install dependencies

```bash
npm install


2) Start dev server
npm run dev

3) Open the URL

Open the URL shown in your terminal (usually):

http://localhost:5173


Cypress (already installed)
1) Open Cypress Runner (GUI)

Make sure the dev server is running:

npm run dev


Then open Cypress:

npx cypress open


Choose E2E Testing, select your browser, and run your tests.

2) Run Cypress in terminal (headless)

(Useful for CI/CD)

npx cypress run

⚙️ Recommended Cypress setup (baseUrl)

In cypress.config.ts, make sure baseUrl points to your Vite dev server:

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


Now you can visit routes easily:

cy.visit("/contact");

🧪 Example E2E test (smoke test)

Create this file:

cypress/e2e/smoke.cy.ts


Then add:

describe("SpongeBiz smoke test", () => {
  it("loads the home page", () => {
    cy.visit("/");
    cy.contains("SpongeBiz").should("be.visible"); // update text if your heading differs
  });
});


Run it inside the Cypress UI (E2E runner).

🧱 POM tip (stable selectors)

For Cypress tests, always use data-cy attributes in your UI:

<input data-cy="fullName" />
<button data-cy="sendBtn">Send message</button>


✅ This makes your tests stable, even when styling/classes change.

🔗 Customize the social links

Edit this file:

src/components/FloatingButtons.tsx


Replace:

instagramUrl

whatsappUrl (use your real WhatsApp number in wa.me format)

🏗️ Build for production
npm run build
npm run preview


---


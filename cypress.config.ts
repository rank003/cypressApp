import { defineConfig } from "cypress";

export default defineConfig({
  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
  },

  e2e: {
    baseUrl: "http://localhost:5173", // ✅ your Vite app URL (change if different)
    setupNodeEvents(on, config) {
      return config;
    },
  },
});

import { defineConfig } from "cypress";

export default defineConfig({
  defaultCommandTimeout: 60000,
  allowCypressEnv: false,
  env: {
    apiurl: "https://pricelabs.co/signin",
  },
  e2e: {
    baseUrl: "https://pricelabs.co",
    chromeWebSecurity: false,
    specPattern: "cypress/e2e/specs/features/**/*.spec.ts",
    supportFile: "cypress/support/e2e.ts",
    viewportWidth: 1280,
    viewportHeight: 720,
    screenshotOnRunFailure: true,
    video: false,
    reporter: "mochawesome",
    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: true,
      json: true,
      charts: true
    },
    setupNodeEvents(on, config) {
    },
  },
});


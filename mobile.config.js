const { defineConfig } = require("cypress");

module.exports = defineConfig({
  "retries":2,
  e2e: {
    "baseUrl": "http://localhost:3000",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  viewportWidth: 960,
  viewportHeight: 640,
});

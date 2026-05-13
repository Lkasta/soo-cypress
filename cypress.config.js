const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: "http://localhost:8080/so-e",

    viewportWidth: 1366,
    viewportHeight: 768,

    setupNodeEvents(on, config) {
      // events
    },
  },
});
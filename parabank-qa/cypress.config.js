const { defineConfig } = require('cypress');
module.exports = defineConfig({ e2e: { baseUrl: 'https://parabank.parasoft.com', testIsolation: true }, video: false, screenshotOnRunFailure: false, retries: 0, defaultCommandTimeout: 15000 });

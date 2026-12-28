const { defineConfig } = require('cypress')

module.exports = defineConfig({
  video: false,
  defaultCommandTimeout: 10000,
  e2e: {
    baseUrl: 'http://localhost:3000',
    fixturesFolder: false,
    specPattern: 'cypress/integration/**/*.ts',
    supportFile: 'cypress/support/index.js',
  },
})

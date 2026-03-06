// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const env1 = require('./config/env.config');

module.exports = defineConfig({
  testDir: './tests',
  timeout: env1.timeout,
  expect: {
    timeout: 5000,
  },
  fullyParallel: false,
  retries: 1,
  workers: 3,
  reporter: [
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['./utils/customReporter.js'],
  ],
  use: {
    baseURL: env1.baseURL,
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

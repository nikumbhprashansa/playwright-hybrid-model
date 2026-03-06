const { test: base } = require('@playwright/test');
const PageManager = require('../pages/PageManager');

/**
 * Custom fixture that automatically provides PageManager to all tests
 */
const test = base.extend({
  pageManager: async ({ page }, use) => {
    const pm = new PageManager(page);
    await use(pm);
  },
});

module.exports = { test };

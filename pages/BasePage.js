/**
 * BasePage - Contains reusable methods shared across all page objects
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path
   * @param {string} path - relative or absolute URL
   */
  async navigateTo(path) {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Get the current page title
   * @returns {Promise<string>}
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Get the current page URL
   * @returns {Promise<string>}
   */
  async getPageURL() {
    return this.page.url();
  }

  /**
   * Click on an element identified by selector
   * @param {string} selector
   */
  async clickElement(selector) {
    await this.page.locator(selector).click();
  }

  /**
   * Fill text into an input field
   * @param {string} selector
   * @param {string} text
   */
  async fillText(selector, text) {
    await this.page.locator(selector).fill(text);
  }

  /**
   * Get text content of an element
   * @param {string} selector
   * @returns {Promise<string>}
   */
  async getElementText(selector) {
    return await this.page.locator(selector).textContent();
  }

  /**
   * Check if an element is visible
   * @param {string} selector
   * @returns {Promise<boolean>}
   */
  async isElementVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Wait for an element to be visible
   * @param {string} selector
   * @param {number} timeout - default 10000ms
   */
  async waitForElement(selector, timeout = 10000) {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for page navigation to complete
   */
  async waitForNavigation() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get attribute value of an element
   * @param {string} selector
   * @param {string} attribute
   * @returns {Promise<string|null>}
   */
  async getElementAttribute(selector, attribute) {
    return await this.page.locator(selector).getAttribute(attribute);
  }

  /**
   * Select option from a dropdown by value
   * @param {string} selector
   * @param {string} value
   */
  async selectDropdownByValue(selector, value) {
    await this.page.locator(selector).selectOption({ value });
  }

  /**
   * Take a screenshot
   * @param {string} name - screenshot file name
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }
}

module.exports = BasePage;

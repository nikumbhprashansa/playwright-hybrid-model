const BasePage = require('./BasePage');

/**
 * AboutUsPage - ParaBank About Us page
 * URL: https://parabank.parasoft.com/about.htm
 */
class AboutUsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Page elements
    this.pageTitle = '#rightPanel h1, #rightPanel .title';
    this.rightPanel = '#rightPanel';
    this.pageContent = '#rightPanel p';
    this.parasoftLink = 'a[href*="parasoft.com"]';
  }

  /**
   * Open About Us page directly
   */
  async openAboutUsPage() {
    await this.navigateTo('/parabank/about.htm');
    await this.waitForNavigation();
  }

  /**
   * Get the About Us page heading text
   * @returns {Promise<string>}
   */
  async getPageHeading() {
    return await this.getElementText(this.pageTitle);
  }

  /**
   * Check if the right panel content is visible
   * @returns {Promise<boolean>}
   */
  async isContentVisible() {
    return await this.isElementVisible(this.rightPanel);
  }

  /**
   * Get the About Us description text
   * @returns {Promise<string>}
   */
  async getAboutDescription() {
    return await this.getElementText(this.pageContent);
  }

  /**
   * Check if Parasoft link is present on the page
   * @returns {Promise<boolean>}
   */
  async isParasoftLinkVisible() {
    return await this.isElementVisible(this.parasoftLink);
  }

  /**
   * Click the Parasoft website link
   */
  async clickParasoftLink() {
    await this.clickElement(this.parasoftLink);
  }

  /**
   * Get the current page URL
   * @returns {Promise<string>}
   */
  async getAboutUsPageURL() {
    return await this.getPageURL();
  }
}

module.exports = AboutUsPage;

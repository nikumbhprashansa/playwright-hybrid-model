const BasePage = require('./BasePage');

/**
 * SolutionsPage - ParaBank Web Services / Solutions page
 * URL: https://parabank.parasoft.com/services.htm
 */
class SolutionsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Page elements
    this.pageTitle = '#rightPanel h1, #rightPanel .title';
    this.rightPanel = '#rightPanel';
    this.bookstoreLink = 'a[href*="bookstore"]';
    this.wsdlLinks = '#rightPanel a[href*="wsdl"]';

    // Service endpoints
    this.loanProcessorEndpoint = 'a[href*="LoanProcessor"]';
    this.bankServiceEndpoint = 'a[href*="ParaBank"]';
  }

  /**
   * Open Solutions page directly
   */
  async openSolutionsPage() {
    await this.navigateTo('/parabank/services.htm');
    await this.waitForNavigation();
  }

  /**
   * Get the Solutions page heading text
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
   * Get the current page URL
   * @returns {Promise<string>}
   */
  async getSolutionsPageURL() {
    return await this.getPageURL();
  }

  /**
   * Check if the page contains service/WSDL links
   * @returns {Promise<boolean>}
   */
  async hasServiceLinks() {
    const count = await this.page.locator(this.wsdlLinks).count();
    return count > 0;
  }

  /**
   * Get count of WSDL links on the page
   * @returns {Promise<number>}
   */
  async getWsdlLinksCount() {
    return await this.page.locator(this.wsdlLinks).count();
  }
}

module.exports = SolutionsPage;

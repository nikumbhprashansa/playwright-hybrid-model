const BasePage = require('./BasePage');

/**
 * ParaBankPortalPage - Main portal page with navigation to all sections
 * URL: https://parabank.parasoft.com
 */
class ParaBankPortalPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Navigation links
    this.aboutUsLink = 'a[href="about.htm"]';
    this.servicesLink = 'a[href="services.htm"]';
    this.homeLink = 'a[href="index.htm"]';
    this.adminPageLink = 'a[href="admin.htm"]';

    // Header elements
    this.paraBankLogo = '.logo';
    this.headerPanel = '#headerPanel';

    // Footer links
    this.footerHomeLink = '#footerPanel a[href="index.htm"]';
    this.footerAboutLink = '#footerPanel a[href="about.htm"]';
    this.footerServicesLink = '#footerPanel a[href="services.htm"]';
    this.footerSitemapLink = 'a[href="sitemap.htm"]';
    this.footerContactLink = 'a[href="contact.htm"]';

    // Left panel - Login section
    this.usernameInput = 'input[name="username"]';
    this.passwordInput = 'input[name="password"]';
    this.loginButton = 'input[value="Log In"]';

    // Customer care link
    this.customerCareLink = 'a[href="contact.htm"]';
  }

  /**
   * Open ParaBank home page
   */
  async openPortal() {
    await this.navigateTo('/');
  }

  /**
   * Navigate to Solutions page (About Us)
   */
  async goToSolutionsPage() {
    await this.clickElement(this.servicesLink);
    await this.waitForNavigation();
  }

  /**
   * Navigate to About Us page
   */
  async goToAboutUsPage() {
    await this.clickElement(this.aboutUsLink);
    await this.waitForNavigation();
  }

  /**
   * Navigate to Home page
   */
  async goToHomePage() {
    await this.clickElement(this.homeLink);
    await this.waitForNavigation();
  }

  /**
   * Navigate to Admin page
   */
  async goToAdminPage() {
    await this.clickElement(this.adminPageLink);
    await this.waitForNavigation();
  }

  /**
   * Navigate to Contact Us page
   */
  async goToContactPage() {
    await this.clickElement(this.customerCareLink);
    await this.waitForNavigation();
  }

  /**
   * Login with username and password
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.fillText(this.usernameInput, username);
    await this.fillText(this.passwordInput, password);
    await this.clickElement(this.loginButton);
    await this.waitForNavigation();
  }

  /**
   * Check if the ParaBank logo is visible
   * @returns {Promise<boolean>}
   */
  async isLogoVisible() {
    return await this.isElementVisible(this.paraBankLogo);
  }

  /**
   * Get the page heading/title text
   * @returns {Promise<string>}
   */
  async getPortalTitle() {
    return await this.getPageTitle();
  }
}

module.exports = ParaBankPortalPage;

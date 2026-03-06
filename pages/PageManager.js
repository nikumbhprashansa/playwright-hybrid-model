const ParaBankPortalPage = require('./ParaBankPortalPage');
const SolutionsPage = require('./SolutionsPage');
const AboutUsPage = require('./AboutUsPage');

/**
 * PageManager - Factory class that creates and returns page object instances.
 * Ensures a single point of access for all page objects.
 */
class PageManager {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this._paraBankPortalPage = null;
    this._solutionsPage = null;
    this._aboutUsPage = null;
  }

  /**
   * Get ParaBankPortalPage instance (lazy initialization)
   * @returns {ParaBankPortalPage}
   */
  getParaBankPortalPage() {
    if (!this._paraBankPortalPage) {
      this._paraBankPortalPage = new ParaBankPortalPage(this.page);
    }
    return this._paraBankPortalPage;
  }

  /**
   * Get SolutionsPage instance (lazy initialization)
   * @returns {SolutionsPage}
   */
  getSolutionsPage() {
    if (!this._solutionsPage) {
      this._solutionsPage = new SolutionsPage(this.page);
    }
    return this._solutionsPage;
  }

  /**
   * Get AboutUsPage instance (lazy initialization)
   * @returns {AboutUsPage}
   */
  getAboutUsPage() {
    if (!this._aboutUsPage) {
      this._aboutUsPage = new AboutUsPage(this.page);
    }
    return this._aboutUsPage;
  }
}

module.exports = PageManager;

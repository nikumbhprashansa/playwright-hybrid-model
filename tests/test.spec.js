const { test } = require('../fixtures/basefixture');
const { expect } = require('@playwright/test');


test.describe('ParaBank Portal Tests', () => {

  test.beforeEach(async ({ pageManager }) => {

    /** @type {import('../pages/PageManager')} */
    const pm = pageManager;
    const portalPage = pm.getParaBankPortalPage();
    await portalPage.openPortal();
  });

  test('Verify ParaBank portal page loads successfully @smoke', async ({ pageManager }) => {
    const portalPage = pageManager.getParaBankPortalPage();
    const title = await portalPage.getPortalTitle();
    expect(title).toContain('ParaBank');
  });

  test('Navigate to About Us page from portal @regression', async ({ pageManager }, testInfo) => {
    if(testInfo.retry){
      console.log("write codde here if some actions needs to be taken before retrying the test. Like database reset or any other action which needs to be performed before retrying the test");
    }
    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.goToAboutUsPage();

    const aboutUsPage = pageManager.getAboutUsPage();
    const url = await aboutUsPage.getAboutUsPageURL();
    expect(url).toContain('about.htm');
  });

  test('Navigate to Solutions page from portal @regression', async ({ pageManager }) => {
    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.goToSolutionsPage();

    const solutionsPage = pageManager.getSolutionsPage();
    const url = await solutionsPage.getSolutionsPageURL();
    expect(url).toContain('services.htm');
  });
});

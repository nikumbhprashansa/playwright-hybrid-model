const { test } = require('../fixtures/basefixture');
const { expect } = require('@playwright/test');
const { generateInvalidCredentials, generateContactData } = require('../test-data/fakerData');

test.describe.configure({ mode: 'parallel' });

test.describe('Faker Data Tests', () => {

  test.beforeEach(async ({ pageManager }) => {
    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.openPortal();
  });

  test('Login with random invalid credentials (Faker data) @smoke @negative', async ({ pageManager }) => {
    const credentials = await generateInvalidCredentials();
    console.log(`Testing login with random credentials - Username: ${credentials.username}`);

    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.login(credentials.username, credentials.password);

    const url = await portalPage.getPageURL();
    expect(url).toContain('login.htm');
  });

  test('Submit Contact Us form with random Faker data @regression', async ({ pageManager }) => {
    const contactData = await generateContactData();
    console.log(`Submitting contact form with Faker data - Name: ${contactData.name}, Email: ${contactData.email}`);

    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.goToContactPage();

    const url = await portalPage.getPageURL();
    expect(url).toContain('contact.htm');

    // Fill contact form with Faker-generated data
    await portalPage.fillText('#name', contactData.name);
    await portalPage.fillText('#email', contactData.email);
    await portalPage.fillText('#phone', contactData.phone);
    await portalPage.fillText('#message', contactData.message);
  });
});

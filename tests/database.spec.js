const { test } = require('../fixtures/basefixture');
const { expect } = require('@playwright/test');
const db = require('../utils/dbHelper');
const { getUserFromDB, insertTestUser, deleteTestUser, getUserCount } = require('../test-data/dbData');

test.describe('Database Data Tests', () => {

  // Connect to DB before all tests
  test.beforeAll(async () => {
    await db.connect();
  });

  // Close DB connection after all tests
  test.afterAll(async () => {
    await db.close();
  });

  test('Verify user exists in database @smoke', async ({ pageManager }) => {
    // Step 1: Query database for user
    const user = await getUserFromDB('john');
    console.log('User from DB:', user);

    expect(user).not.toBeNull();
    expect(user.username).toBe('john');

    // Step 2: Use DB data to login via UI
    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.openPortal();
    await portalPage.login(user.username, user.password);
  });

  test('Validate user count from database @regression', async () => {
    // Query total users from database
    const count = await getUserCount();
    console.log(`Total users in DB: ${count}`);

    expect(count).toBeGreaterThan(0);
  });

  test('Insert and cleanup test user via database @regression', async ({ pageManager }) => {
    const testUser = {
      username: 'testuser_playwright',
      password: 'Test@123',
      firstName: 'Test',
      lastName: 'User',
    };

    // Step 1: Insert test user into DB (setup)
    await insertTestUser(testUser);
    console.log(`Inserted test user: ${testUser.username}`);

    // Step 2: Verify user exists in DB
    const user = await getUserFromDB(testUser.username);
    expect(user).not.toBeNull();
    expect(user.username).toBe(testUser.username);

    // Step 3: Use the DB user to login via UI
    const portalPage = pageManager.getParaBankPortalPage();
    await portalPage.openPortal();
    await portalPage.login(testUser.username, testUser.password);

    // Step 4: Cleanup - delete test user from DB
    await deleteTestUser(testUser.username);
    console.log(`Cleaned up test user: ${testUser.username}`);

    // Step 5: Verify cleanup
    const deletedUser = await getUserFromDB(testUser.username);
    expect(deletedUser).toBeNull();
  });
});

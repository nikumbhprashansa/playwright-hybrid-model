/**
 * Faker-based test data generators
 * Use this for scenarios where unique/random data is needed per test run
 * (e.g., registration, form submissions, contact forms)
 *
 * Note: @faker-js/faker v10+ is ESM-only, so we use dynamic import()
 */

let faker;

/**
 * Load faker module (called once, cached after first call)
 */
async function loadFaker() {
  if (!faker) {
    const module = await import('@faker-js/faker');
    faker = module.faker;
  }
  return faker;
}

/**
 * Generate random registration data for new user signup
 * @returns {Promise<Object>} registration data
 */
async function generateRegistrationData() {
  const faker = await loadFaker();
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    firstName,
    lastName,
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    phone: faker.phone.number(),
    ssn: faker.string.numeric(9),
    username: faker.internet.username({ firstName, lastName }),
    password: faker.internet.password({ length: 10 }),
  };
}

/**
 * Generate random contact form data
 * @returns {Promise<Object>} contact form data
 */
async function generateContactData() {
  const faker = await loadFaker();
  return {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    message: faker.lorem.sentence(10),
  };
}

/**
 * Generate random login credentials (for negative/invalid login tests)
 * @returns {Promise<Object>} invalid credentials
 */
async function generateInvalidCredentials() {
  const faker = await loadFaker();
  return {
    username: faker.internet.username(),
    password: faker.internet.password({ length: 8 }),
  };
}

module.exports = {
  generateRegistrationData,
  generateContactData,
  generateInvalidCredentials,
};

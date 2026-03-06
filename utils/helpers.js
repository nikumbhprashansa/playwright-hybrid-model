/**
 * Utility helper functions for tests
 */

/**
 * Generate a random string of given length
 * @param {number} length
 * @returns {string}
 */
function generateRandomString(length = 8) {
  return Math.random().toString(36).substring(2, 2 + lengt]h);
}

/**
 * Get current date in MM/DD/YYYY format
 * @returns {string}
 */
function getCurrentDate() {
  const today = new Date();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const yyyy = today.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

/**
 * Wait for a specified duration
 * @param {number} ms - milliseconds
 * @returns {Promise<void>}
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
  generateRandomString,
  getCurrentDate,
  delay,
};

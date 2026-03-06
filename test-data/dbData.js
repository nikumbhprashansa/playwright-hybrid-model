const db = require('../utils/dbHelper');

/**
 * Database test data functions
 * Use these to fetch, insert, or clean up test data from MySQL
 */

/**
 * Get user details from database by username
 * @param {string} username
 * @returns {Promise<Object|null>} user record
 */
async function getUserFromDB(username) {
  return await db.getOne(
    'SELECT * FROM users WHERE username = ?',
    [username]
  );
}

/**
 * Get all accounts for a user
 * @param {number} userId
 * @returns {Promise<Array>} list of accounts
 */
async function getAccountsByUserId(userId) {
  return await db.executeQuery(
    'SELECT * FROM accounts WHERE user_id = ?',
    [userId]
  );
}

/**
 * Get latest transaction for a user
 * @param {string} username
 * @returns {Promise<Object|null>} latest transaction
 */
async function getLatestTransaction(username) {
  return await db.getOne(
    `SELECT t.* FROM transactions t 
     JOIN accounts a ON t.account_id = a.id 
     JOIN users u ON a.user_id = u.id 
     WHERE u.username = ? 
     ORDER BY t.created_at DESC LIMIT 1`,
    [username]
  );
}

/**
 * Insert a test user into database (for test setup)
 * @param {Object} userData - { username, password, firstName, lastName }
 * @returns {Promise<Object>} insert result
 */
async function insertTestUser(userData) {
  return await db.executeQuery(
    'INSERT INTO users (username, password, first_name, last_name) VALUES (?, ?, ?, ?)',
    [userData.username, userData.password, userData.firstName, userData.lastName]
  );
}

/**
 * Delete a test user from database (for test cleanup)
 * @param {string} username
 * @returns {Promise<Object>} delete result
 */
async function deleteTestUser(username) {
  return await db.executeQuery(
    'DELETE FROM users WHERE username = ?',
    [username]
  );
}

/**
 * Get total number of users in the database
 * @returns {Promise<number>} user count
 */
async function getUserCount() {
  return await db.getCount('users');
}

module.exports = {
  getUserFromDB,
  getAccountsByUserId,
  getLatestTransaction,
  insertTestUser,
  deleteTestUser,
  getUserCount,
};

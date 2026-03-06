const mysql = require('mysql2/promise');
const dbConfig = require('../config/db.config');

/**
 * DBHelper - Reusable MySQL database utility
 * Manages connection pool and provides query execution methods
 */
class DBHelper {
  constructor() {
    this.pool = null;
  }

  /**
   * Create a connection pool (call once, reuse across queries)
   */
  async connect() {
    if (!this.pool) {
      this.pool = mysql.createPool({
        host: dbConfig.host,
        port: dbConfig.port,
        user: dbConfig.user,
        password: dbConfig.password,
        database: dbConfig.database,
        waitForConnections: true,
        connectionLimit: 5,
        queueLimit: 0,
      });
      console.log(`Connected to MySQL: ${dbConfig.host}/${dbConfig.database}`);
    }
    return this.pool;
  }

  /**
   * Execute a SQL query with optional parameters
   * @param {string} sql - SQL query string (use ? for placeholders)
   * @param {Array} params - Array of parameter values
   * @returns {Promise<Array>} query results
   * 
   * @example
   * // Select with parameters
   * const users = await db.executeQuery('SELECT * FROM users WHERE username = ?', ['john']);
   * 
   * // Insert
   * await db.executeQuery('INSERT INTO users (username, password) VALUES (?, ?)', ['john', 'demo']);
   */
  async executeQuery(sql, params = []) {
    const pool = await this.connect();
    const [rows] = await pool.execute(sql, params);
    return rows;
  }

  /**
   * Get a single row from query result
   * @param {string} sql - SQL query
   * @param {Array} params - parameters
   * @returns {Promise<Object|null>} single row or null
   */
  async getOne(sql, params = []) {
    const rows = await this.executeQuery(sql, params);
    return rows.length > 0 ? rows[0] : null;
  }

  /**
   * Get count of rows matching a query
   * @param {string} table - table name
   * @param {string} whereClause - WHERE condition (e.g., 'username = ?')
   * @param {Array} params - parameters
   * @returns {Promise<number>} row count
   */
  async getCount(table, whereClause = '1=1', params = []) {
    const rows = await this.executeQuery(
      `SELECT COUNT(*) as count FROM ${table} WHERE ${whereClause}`,
      params
    );
    return rows[0].count;
  }

  /**
   * Close the connection pool
   */
  async close() {
    if (this.pool) {
      await this.pool.end();
      this.pool = null;
      console.log('MySQL connection pool closed');
    }
  }
}

// Export a singleton instance so all tests share one pool
module.exports = new DBHelper();

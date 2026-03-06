/**
 * Database configuration for MySQL
 * Reads connection details from environment variables for security
] */
const dbConfig = {
  dev: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'parabank_dev',
  },
  trial: {
    host: process.env.DB_HOST || 'trial-db.parabank.com',
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'trialUser',
    password: process.env.DB_PASSWORD || 'trialPass',
    database: process.env.DB_NAME || 'parabank_trial',
  },
  prod: {
    host: process.env.DB_HOST || 'prod-db.parabank.com',
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'prodUser',
    password: process.env.DB_PASSWORD || 'prodPass',
    database: process.env.DB_NAME || 'parabank_prod',
  },
};

const ENV = process.env.ENV || 'dev';

module.exports = dbConfig[ENV];

const ENV = process.env.ENV || 'dev';

const config = {
  dev: {
    baseURL: 'https://dev.parabank.com',
    username: 'devUser',
    password: 'devPass',
    timeout: 1000
  },
  trial: {
    baseURL: 'https://trial.parabank.com',
    username: 'trialUser',
    password: 'trialPass',
    timeout: 1000
  },
  prod: {
    baseURL: 'https://parabank.parasoft.com',
    username: 'john',
    password: 'demo',
    timeout: 15000
  }
};

module.exports = config[ENV];

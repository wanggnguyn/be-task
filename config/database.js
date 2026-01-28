// const mysql = require('mysql2/promise');
const { DATABASE_HOST, DATABASE_USERNAME, DATABASE_PASSWORD, DATABASE_NAME } = require('./env');
// const pool = mysql.createPool({
//   host: DATABASE_HOST,
//   user: DATABASE_USERNAME,
//   password: DATABASE_PASSWORD,
//   database: DATABASE_NAME,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// module.exports = pool;

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(DATABASE_NAME, DATABASE_USERNAME, DATABASE_PASSWORD, {
  host: DATABASE_HOST,
  dialect: 'mysql',
  logging: false 
});

module.exports = sequelize;
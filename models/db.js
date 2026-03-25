const { Sequelize } = require('sequelize');

// Update database name, username and password as per Laragon defaults
const sequelize = new Sequelize('inventory_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false, // Turn off query logging for cleaner console
});

module.exports = sequelize;

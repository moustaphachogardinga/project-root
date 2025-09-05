const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("testdb", "root", "password", {
  host: "localhost",
  dialect: "mysql", // ou "postgres"
  logging: false
});

module.exports = sequelize;

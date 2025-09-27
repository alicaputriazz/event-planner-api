const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("event_planner_app", "admin", "password", {
  host: "127.0.0.1",
  dialect: "mysql",
});

module.exports = sequelize;

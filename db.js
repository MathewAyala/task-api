const { Sequelize } = require("sequelize");
const db = new Sequelize("postgres://localhost:5432/task_api", {
  logging: false,
});

// const User = require("./models/User");
// const Task = require("./models/Task");

// User.hasMany(Task);
// Task.belongsTo(User);

module.exports = db;

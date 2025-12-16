const sequelize = require('../config/database');
const Map = require('./Map');
const Robot = require('./Robot');
const Task = require('./Task');

module.exports = {
  sequelize,
  Map,
  Robot,
  Task
};

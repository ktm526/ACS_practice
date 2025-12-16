const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Robot = sequelize.define('Robot', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nodeId: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'node_id'
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'idle'
    // idle: 대기, error: 에러, charging: 충전, moving: 이동
  }
}, {
  tableName: 'robots',
  timestamps: true,
  underscored: true
});

module.exports = Robot;

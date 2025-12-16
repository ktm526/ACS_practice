const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  robotId: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'robot_id'
  },
  toNodeId: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'to_node_id'
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pending'
    // pending: 대기, in_progress: 진행중, completed: 완료, cancelled: 취소
  },
  path: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      const value = this.getDataValue('path');
      return value ? JSON.parse(value) : [];
    },
    set(value) {
      this.setDataValue('path', JSON.stringify(value || []));
    }
  },
  distance: {
    type: DataTypes.FLOAT,
    allowNull: true,
    defaultValue: 0
  }
}, {
  tableName: 'tasks',
  timestamps: true,
  underscored: true
});

module.exports = Task;

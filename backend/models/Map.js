const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Map = sequelize.define('Map', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  x: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  },
  y: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  },
  label: {
    type: DataTypes.STRING,
    allowNull: true
  },
  connections: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: '[]',
    get() {
      const value = this.getDataValue('connections');
      return value ? JSON.parse(value) : [];
    },
    set(value) {
      this.setDataValue('connections', JSON.stringify(value || []));
    }
  }
}, {
  tableName: 'maps',
  timestamps: true,
  underscored: true
});

module.exports = Map;

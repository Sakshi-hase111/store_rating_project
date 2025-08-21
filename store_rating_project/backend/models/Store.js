const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Store = sequelize.define('Store', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  email: { type: DataTypes.STRING(255), allowNull: true, validate: { isEmail: true } },
  address: { type: DataTypes.STRING(400), allowNull: true },
  ownerId: { type: DataTypes.INTEGER, allowNull: true }
}, { tableName: 'Stores' });

module.exports = Store;

const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')
const User = require('./User')

const Event = sequelize.define('event', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  location: { type: DataTypes.TEXT, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
}) 

// Relationshipnya
User.hasMany(Event, { foreignKey: 'created_by', onDelete: 'CASCADE' });
Event.belongsTo(User, { foreignKey: 'created_by' })

module.exports = Event;


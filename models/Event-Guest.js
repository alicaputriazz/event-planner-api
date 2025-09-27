const { DataTypes } = require('sequelize');
const sequelize = require('../config/database')
const User = require('./User')
const Event = require('./Event')

const EventGuest = sequelize.define('event_guest', {
  event_id: { type: DataTypes.INTEGER, allowNull: false },
  guest_id: { type: DataTypes.INTEGER, allowNull: false },
  invitation_status: { type: DataTypes.ENUM('pending', 'accepted', 'rejected'), defaultValue: 'pending' },
},
{
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['event_id', 'guest_id']
    }
  ]
}
)

module.exports = EventGuest;

Event.hasMany(EventGuest, { foreignKey: "event_id", onDelete: "CASCADE" });
User.hasMany(EventGuest, { foreignKey: "guest_id", onDelete: "CASCADE" });

EventGuest.belongsTo(Event, { foreignKey: "event_id" });
EventGuest.belongsTo(User, { foreignKey: "guest_id" });
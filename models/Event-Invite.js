const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')
const User = require('./User')
const Event = require('./Event')


const EventInvite = sequelize.define('event_invite', {
  invitation_status: { type: DataTypes.ENUM('pending', 'accepted', 'rejected'), defaultValue: 'pending' },
  created_by: { type: DataTypes.INTEGER, allowNull: false }
})

// Relasi ke Event (1 Event punya banyak Undangan)
Event.hasMany(EventInvite, { foreignKey: 'event_id', onDelete: 'CASCADE' })
EventInvite.belongsTo(Event, { foreignKey: 'event_id'})

// Relasi ke User sebagai Guest (yang diundang)
User.hasMany(EventInvite, { foreignKey: 'guest_id', onDelete: 'CASCADE' })
EventInvite.belongsTo(User, { foreignKey: 'guest_id', onDelete: 'CASCADE', as: 'guest' })

// Relasi ke User sebagai Creator undangan (yang membuat invite)
User.hasMany(EventInvite, { foreignKey: 'created_by', onDelete: 'CASCADE', as: 'created_invites' })
EventInvite.belongsTo(User, { foreignKey: 'created_by', as: 'creator' } )

module.exports = EventInvite;
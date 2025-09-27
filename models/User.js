const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')
const bcrypt = require('bcrypt')

const User = sequelize.define('user', {
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull:false },
},
{
  defaultScope: {
    attributes: {exclude: ['password']}
  },
  scopes: {
    withPassword: {
      attributes: {}
    }
  }
})

// Hash password 
User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10)
})

module.exports = User;  
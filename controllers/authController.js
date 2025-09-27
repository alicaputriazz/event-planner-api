const User = require('../models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const JWT_SECRET = 'ambatukkam'

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body
    const user = await User.create({ username, email, password })
    res.status(201).json({ message: 'User Successfully Registered' })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}


exports.login = async (req, res) => {
 try {
  const { email, password } = req.body
  const user = await User.scope('withPassword').findOne({ where: { email } })
  if(!user) return res.status(400).json({ error: 'Invalid Email and Password' })

  const validPassword = await bcrypt.compare(password, user.password)
  if(!validPassword) return res.status(400).json({ error: 'Invalid Email and Password' })
  
  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' })
  res.json({ message: 'Logged already successfully', token })
 } catch (error) {
  res.status(400).json({ error: error.message })
 }
}
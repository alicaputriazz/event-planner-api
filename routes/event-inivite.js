const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/authMiddleware')

const {
  getAllInviteMadeByUser, // mendapatkan SEMUA data Undangan berdasarkan yang lagi login 
  getInviteMadeById, // mendapatkan SEMUA data Undangan berdasarkan yang lagi login 
  getAllInvitedEvent, // mendapatkan SEMUA Undangan yang dibuat oleh user lain
  createEventInvite, // membuat event invite
  updateEventInviteAsGuest, // mengubah event invite
  deleteEventInvite, // menghapus event invite

} = require('../controllers/eventInviteController')

// protected route
router.get('/made', authMiddleware, getAllInviteMadeByUser)
router.get('/made/:id', authMiddleware, getInviteMadeById)
router.get('/receive', authMiddleware, getAllInvitedEvent)
router.post('/', authMiddleware, createEventInvite)
router.put('/receive/:id', authMiddleware, updateEventInviteAsGuest)
router.delete('/made/:id', authMiddleware, deleteEventInvite)

module.exports = router;
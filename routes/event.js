const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const {
  getAllEventMadeByUser,
  getEventUserById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController')

// protected route
router.post('/', authMiddleware, createEvent)
router.put('/:id', authMiddleware, updateEvent)
router.delete('/:id', authMiddleware, deleteEvent)
router.get('/made', authMiddleware, getAllEventMadeByUser)
router.get('/made/:id', authMiddleware, getEventUserById)

module.exports = router;
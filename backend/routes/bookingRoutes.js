const express = require('express')
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBookingById,
  cancelBooking,
  updateBookingStatus,
} = require('../controllers/bookingController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/',                protect,             createBooking)
router.get('/my',               protect,             getMyBookings)
router.get('/',                 protect, adminOnly,  getAllBookings)
router.get('/:id',              protect,             getBookingById)
router.patch('/:id/cancel',     protect,             cancelBooking)
router.patch('/:id/status',     protect, adminOnly,  updateBookingStatus)

module.exports = router

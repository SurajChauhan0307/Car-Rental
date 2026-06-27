const Booking = require('../models/bookingModel')

/* ── POST /api/bookings ── (protected) */
const createBooking = async (req, res) => {
  try {
    const { carId, carName, pickupDate, returnDate, pickupLocation, totalDays, totalPrice } = req.body

    if (!carId || !carName || !pickupDate || !returnDate || !pickupLocation) {
      return res.status(400).json({ success: false, message: 'All booking fields are required.' })
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      return res.status(400).json({ success: false, message: 'Return date must be after pickup date.' })
    }

    const booking = await Booking.create({
      user: req.user._id,
      carId,
      carName,
      pickupDate:     new Date(pickupDate),
      returnDate:     new Date(returnDate),
      pickupLocation,
      totalDays:  totalDays  || Math.ceil((new Date(returnDate) - new Date(pickupDate)) / 86400000),
      totalPrice: totalPrice || 0,
    })

    res.status(201).json({ success: true, message: 'Booking confirmed!', booking })
  } catch (err) {
    console.error('Create booking error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to create booking.' })
  }
}

/* ── GET /api/bookings/my ── (protected) */
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json({ success: true, bookings })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch bookings.' })
  }
}

/* ── GET /api/bookings ── (admin) */
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
    res.json({ success: true, bookings })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch bookings.' })
  }
}

/* ── GET /api/bookings/:id ── (protected) */
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' })

    /* allow owner or admin */
    if (String(booking.user) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' })
    }

    res.json({ success: true, booking })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch booking.' })
  }
}

/* ── PATCH /api/bookings/:id/cancel ── (protected) */
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' })

    if (String(booking.user) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' })
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled.' })
    }
    if (booking.status === 'completed') {
      return res.status(400).json({ success: false, message: 'Cannot cancel a completed booking.' })
    }

    booking.status = 'cancelled'
    await booking.save()

    res.json({ success: true, message: 'Booking cancelled.', booking })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to cancel booking.' })
  }
}

/* ── PATCH /api/bookings/:id/status ── (admin) */
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body
    const allowed    = ['pending', 'confirmed', 'cancelled', 'completed']
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' })
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' })

    res.json({ success: true, message: 'Status updated.', booking })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update status.' })
  }
}

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBookingById,
  cancelBooking,
  updateBookingStatus,
}

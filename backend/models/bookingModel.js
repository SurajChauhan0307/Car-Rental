const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    carId:   { type: Number, required: true },
    carName: { type: String, required: true },
    pickupDate:     { type: Date, required: true },
    returnDate:     { type: Date, required: true },
    pickupLocation: { type: String, required: true },
    totalDays:  { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'confirmed',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded'],
      default: 'pending',
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Booking', bookingSchema)

const mongoose = require('mongoose')

const carSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true, trim: true },
    type:         { type: String, required: true },
    category:     { type: String, required: true },
    price:        { type: Number, required: true, min: 0 },
    imageUrl:     { type: String, default: '' },
    seats:        { type: Number, required: true },
    fuel:         { type: String, required: true },
    mileage:      { type: String, default: 'N/A' },
    transmission: { type: String, enum: ['Automatic', 'Manual'], required: true },
    color:        { type: String, default: '' },
    year:         { type: Number, default: new Date().getFullYear() },
    isAvailable:  { type: Boolean, default: true },
    features:     { type: [String], default: [] },
    description:  { type: String, default: '' },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Car', carSchema)

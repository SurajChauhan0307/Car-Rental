const Car = require('../models/carModel')

/* ── GET /api/cars ── */
const getAllCars = async (req, res) => {
  try {
    const { category, transmission, maxPrice, search } = req.query
    const filter = {}

    if (category && category !== 'All')        filter.category     = category
    if (transmission && transmission !== 'All') filter.transmission = transmission
    if (maxPrice)                               filter.price        = { $lte: Number(maxPrice) }
    if (search)                                 filter.name         = { $regex: search, $options: 'i' }

    const cars = await Car.find(filter).sort({ createdAt: -1 })
    res.json({ success: true, cars })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch cars.' })
  }
}

/* ── GET /api/cars/:id ── */
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id)
    if (!car) return res.status(404).json({ success: false, message: 'Car not found.' })
    res.json({ success: true, car })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch car.' })
  }
}

/* ── POST /api/cars ── (admin) */
const addCar = async (req, res) => {
  try {
    const car = await Car.create(req.body)
    res.status(201).json({ success: true, message: 'Car added.', car })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

/* ── PUT /api/cars/:id ── (admin) */
const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!car) return res.status(404).json({ success: false, message: 'Car not found.' })
    res.json({ success: true, message: 'Car updated.', car })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

/* ── DELETE /api/cars/:id ── (admin) */
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id)
    if (!car) return res.status(404).json({ success: false, message: 'Car not found.' })
    res.json({ success: true, message: 'Car deleted.' })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete car.' })
  }
}

module.exports = { getAllCars, getCarById, addCar, updateCar, deleteCar }

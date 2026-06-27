const express = require('express')
const {
  getAllCars, getCarById, addCar, updateCar, deleteCar,
} = require('../controllers/carController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/',      getAllCars)
router.get('/:id',   getCarById)
router.post('/',     protect, adminOnly, addCar)
router.put('/:id',   protect, adminOnly, updateCar)
router.delete('/:id',protect, adminOnly, deleteCar)

module.exports = router

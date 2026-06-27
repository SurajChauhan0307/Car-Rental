import React, { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom'
import { FiUsers, FiArrowLeft, FiCalendar, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { MdLocalGasStation, MdSpeed } from 'react-icons/md'
import { BsGearFill, BsStarFill } from 'react-icons/bs'
import { toast } from 'react-toastify'
import axios from 'axios'
import carsData from '../../assets/carsData'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

const Spec = ({ icon: Icon, label, value }) => (
  <div className="flex flex-col items-center gap-1 bg-sky-50 rounded-xl p-3 text-center">
    <Icon className="text-sky-500 text-xl" />
    <span className="text-xs text-slate-400 font-medium">{label}</span>
    <span className="text-sm font-bold text-slate-700">{value}</span>
  </div>
)

const CarDetailPage = () => {
  const { id }       = useParams()
  const location     = useLocation()
  const navigate     = useNavigate()

  /* resolve car from route state or local data */
  const car = location.state?.car || carsData.find((c) => c.id === Number(id))

  const [pickupDate,  setPickupDate]  = useState('')
  const [returnDate,  setReturnDate]  = useState('')
  const [pickupLoc,   setPickupLoc]   = useState('')
  const [totalDays,   setTotalDays]   = useState(0)
  const [totalPrice,  setTotalPrice]  = useState(0)
  const [loading,     setLoading]     = useState(false)
  const [booked,      setBooked]      = useState(false)

  const today = new Date().toISOString().split('T')[0]

  /* recalculate whenever dates change */
  useEffect(() => {
    if (pickupDate && returnDate && returnDate > pickupDate) {
      const diff = Math.ceil(
        (new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)
      )
      setTotalDays(diff)
      setTotalPrice(diff * (car?.price || 0))
    } else {
      setTotalDays(0)
      setTotalPrice(0)
    }
  }, [pickupDate, returnDate, car])

  if (!car) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-sky-50 pt-20">
        <FiAlertCircle size={56} className="text-sky-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700 mb-2">Car not found</h2>
        <Link to="/cars" className="btn-primary mt-4">Browse Cars</Link>
      </div>
    )
  }

  const handleBooking = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem('authToken')
    if (!token) {
      toast.info('Please login to book a car.')
      navigate('/login', { state: { from: `/cars/${id}` } })
      return
    }
    if (!pickupDate || !returnDate) {
      toast.warning('Please select pickup and return dates.')
      return
    }
    if (returnDate <= pickupDate) {
      toast.warning('Return date must be after pickup date.')
      return
    }
    if (!pickupLoc.trim()) {
      toast.warning('Please enter a pickup location.')
      return
    }

    setLoading(true)
    try {
      const res = await axios.post(
        `${BACKEND}/api/bookings`,
        {
          carId:      car.id,
          carName:    car.name,
          pickupDate,
          returnDate,
          pickupLocation: pickupLoc,
          totalDays,
          totalPrice,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (res.data.success) {
        setBooked(true)
        toast.success('🎉 Booking confirmed!')
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Booking failed. Please try again.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  if (booked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50 pt-20 px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-sky-100 p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Booking Confirmed!</h2>
          <p className="text-slate-500 mb-2">
            Your <span className="font-semibold text-sky-600">{car.name}</span> has been reserved.
          </p>
          <p className="text-slate-400 text-sm mb-6">
            {pickupDate} → {returnDate} · {totalDays} day{totalDays > 1 ? 's' : ''} · ₹{totalPrice.toLocaleString()}
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/my-bookings" className="btn-primary px-6 py-2.5 text-sm">My Bookings</Link>
            <Link to="/cars" className="btn-outline px-6 py-2.5 text-sm">Browse More</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white pt-20">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sky-600 hover:text-sky-700 text-sm font-medium transition-colors"
        >
          <FiArrowLeft /> Back
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* ── Left: car info ── */}
          <div>
            {/* Image */}
            <div className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-3xl p-8 mb-6 flex items-center justify-center shadow-inner">
              <img
                src={car.image}
                alt={car.name}
                className="w-full max-h-72 object-contain drop-shadow-xl"
              />
            </div>

            {/* Name & price */}
            <div className="bg-white rounded-2xl border border-sky-100 shadow-md p-6 mb-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-semibold text-sky-500 bg-sky-100 px-2.5 py-1 rounded-full">
                    {car.type}
                  </span>
                  <h1 className="text-2xl font-extrabold text-slate-800 mt-2">{car.name}</h1>
                  <p className="text-slate-400 text-sm">{car.year} · {car.color}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-extrabold text-sky-600">
                    ₹{car.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-400">per day</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <BsStarFill key={i} className="text-amber-400 text-sm" />
                ))}
                <span className="text-xs text-slate-400 ml-1">(4.9 · 124 reviews)</span>
              </div>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-4 gap-3 mb-5">
              <Spec icon={FiUsers}           label="Seats"        value={`${car.seats}`}      />
              <Spec icon={MdLocalGasStation} label="Fuel"         value={car.fuel}            />
              <Spec icon={MdSpeed}           label="Mileage"      value={car.mileage}         />
              <Spec icon={BsGearFill}        label="Transmission" value={car.transmission}    />
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl border border-sky-100 shadow-md p-5">
              <h3 className="font-bold text-slate-700 mb-3">Included Features</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'GPS Navigation', 'Bluetooth Audio', 'Insurance Coverage',
                  'Roadside Assistance', 'Unlimited Mileage', 'AC & Climate Control',
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <FiCheckCircle className="text-green-500 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: booking form ── */}
          <div>
            <div className="bg-white rounded-3xl border border-sky-100 shadow-xl p-7 sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
                <FiCalendar className="text-sky-500" /> Book This Car
              </h2>

              <form onSubmit={handleBooking} className="space-y-4">
                {/* Pickup location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai Airport, Terminal 2"
                    value={pickupLoc}
                    onChange={(e) => setPickupLoc(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                  />
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                      Pickup Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                      Return Date
                    </label>
                    <input
                      type="date"
                      min={pickupDate || today}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                    />
                  </div>
                </div>

                {/* Summary */}
                {totalDays > 0 && (
                  <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200 space-y-2">
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Duration</span>
                      <span className="font-semibold">{totalDays} day{totalDays > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Rate</span>
                      <span className="font-semibold">₹{car.price.toLocaleString()}/day</span>
                    </div>
                    <div className="border-t border-sky-200 pt-2 flex justify-between font-bold">
                      <span className="text-slate-700">Total</span>
                      <span className="text-sky-600 text-lg">₹{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Processing…
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>

                <p className="text-xs text-center text-slate-400">
                  Free cancellation up to 24 hrs before pickup · No hidden fees
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarDetailPage

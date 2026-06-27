import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiCalendar, FiMapPin, FiClock, FiAlertCircle, FiCheckCircle, FiXCircle } from 'react-icons/fi'
import { MdDirectionsCar } from 'react-icons/md'
import { toast } from 'react-toastify'
import axios from 'axios'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

const statusConfig = {
  confirmed: { label: 'Confirmed', icon: FiCheckCircle, color: 'text-green-600 bg-green-50 border-green-200' },
  pending:   { label: 'Pending',   icon: FiClock,       color: 'text-amber-600 bg-amber-50 border-amber-200' },
  cancelled: { label: 'Cancelled', icon: FiXCircle,     color: 'text-red-500 bg-red-50 border-red-200'     },
  completed: { label: 'Completed', icon: FiCheckCircle, color: 'text-sky-600 bg-sky-50 border-sky-200'      },
}

const BookingCard = ({ booking, onCancel }) => {
  const s = statusConfig[booking.status] || statusConfig.pending
  const StatusIcon = s.icon

  return (
    <div className="card p-6 hover:-translate-y-0.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
            <MdDirectionsCar size={28} className="text-sky-500" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{booking.carName}</h3>
            <div className="flex flex-wrap gap-3 mt-1 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <FiCalendar className="text-sky-400" />
                {new Date(booking.pickupDate).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
                {' → '}
                {new Date(booking.returnDate).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
              </span>
              {booking.pickupLocation && (
                <span className="flex items-center gap-1">
                  <FiMapPin className="text-sky-400" />
                  {booking.pickupLocation}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${s.color}`}>
            <StatusIcon size={12} />
            {s.label}
          </span>
          <p className="text-lg font-extrabold text-sky-600">₹{Number(booking.totalPrice).toLocaleString()}</p>
          <p className="text-xs text-slate-400">{booking.totalDays} day{booking.totalDays > 1 ? 's' : ''}</p>
          {booking.status === 'confirmed' || booking.status === 'pending' ? (
            <button
              onClick={() => onCancel(booking._id)}
              className="text-xs text-red-500 hover:underline font-medium"
            >
              Cancel Booking
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

const MyBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading,  setLoading]  = useState(true)
  const navigate = useNavigate()

  const fetchBookings = async () => {
    const token = localStorage.getItem('authToken')
    if (!token) { navigate('/login'); return }
    try {
      const res = await axios.get(`${BACKEND}/api/bookings/my`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setBookings(res.data.bookings || [])
    } catch (err) {
      if (err.response?.status === 401) {
        toast.error('Session expired. Please login again.')
        localStorage.removeItem('authToken')
        navigate('/login')
      } else {
        toast.error('Failed to load bookings.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return
    try {
      const token = localStorage.getItem('authToken')
      await axios.patch(
        `${BACKEND}/api/bookings/${id}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      toast.success('Booking cancelled.')
      fetchBookings()
    } catch {
      toast.error('Failed to cancel booking.')
    }
  }

  useEffect(() => { fetchBookings() }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white pt-20">
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white py-12 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">My Bookings</h1>
        <p className="text-sky-100 text-sm">View and manage all your reservations</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="w-10 h-10 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-24">
            <MdDirectionsCar size={64} className="mx-auto text-sky-200 mb-4" />
            <h3 className="text-xl font-bold text-slate-600 mb-2">No bookings yet</h3>
            <p className="text-slate-400 text-sm mb-6">
              You haven't made any bookings. Find your perfect car today!
            </p>
            <Link to="/cars" className="btn-primary px-8 py-3 text-sm">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-slate-500 text-sm mb-4">
              You have <span className="font-semibold text-sky-600">{bookings.length}</span> booking{bookings.length !== 1 ? 's' : ''}
            </p>
            {bookings.map((b) => (
              <BookingCard key={b._id} booking={b} onCancel={handleCancel} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBookings

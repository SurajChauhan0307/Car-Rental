import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiUsers, FiArrowRight } from 'react-icons/fi'
import { MdLocalGasStation, MdSpeed } from 'react-icons/md'
import { BsGearFill } from 'react-icons/bs'
import HcarsData from '../../assets/HcarsData'

const CarCard = ({ car, visible }) => (
  <div
    className={`card group cursor-pointer transition-all duration-500 ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}
  >
    {/* Image */}
    <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-sky-50 to-blue-50 h-48">
      <img
        src={car.image}
        alt={car.name}
        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        onError={(e) => { e.target.src = '' }}
      />
      <span className="absolute top-3 right-3 bg-sky-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
        {car.type}
      </span>
    </div>

    {/* Body */}
    <div className="p-5">
      <h3 className="text-lg font-bold text-slate-800 mb-1">{car.name}</h3>
      <p className="text-sky-600 font-bold text-xl mb-4">
        ₹{car.price.toLocaleString()}<span className="text-sm font-normal text-slate-400">/day</span>
      </p>

      {/* Specs */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        {[
          { icon: FiUsers,          val: `${car.seats} Seats`   },
          { icon: MdLocalGasStation, val: car.fuel              },
          { icon: MdSpeed,           val: car.mileage           },
          { icon: BsGearFill,        val: car.transmission      },
        ].map(({ icon: Icon, val }) => (
          <div
            key={val}
            className="flex items-center gap-1.5 text-xs text-slate-500 bg-sky-50 rounded-lg px-2 py-1.5"
          >
            <Icon className="text-sky-500 shrink-0" />
            <span className="truncate">{val}</span>
          </div>
        ))}
      </div>

      <Link
        to={`/cars/${car.id}`}
        state={{ car }}
        className="btn-primary w-full flex items-center justify-center gap-2 text-sm py-2.5"
      >
        Book Now <FiArrowRight size={14} />
      </Link>
    </div>
  </div>
)

const HomeCars = () => {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-sub">Our Fleet</p>
          <h2 className="section-title">Featured Cars</h2>
          <p className="text-slate-500 max-w-xl mx-auto mt-2">
            Hand-picked premium vehicles for every occasion. All cars are regularly
            serviced and ready to roll.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HcarsData.map((car, i) => (
            <div key={car.id} style={{ transitionDelay: `${i * 80}ms` }}>
              <CarCard car={car} visible={visible} />
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="text-center mt-12">
          <Link to="/cars" className="btn-outline inline-flex items-center gap-2 text-base px-10 py-3">
            View All Cars <FiArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomeCars

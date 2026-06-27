import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiFilter, FiUsers, FiArrowRight, FiX } from 'react-icons/fi'
import { MdLocalGasStation, MdSpeed } from 'react-icons/md'
import { BsGearFill } from 'react-icons/bs'
import carsData from '../../assets/carsData'

const CATEGORIES = ['All', 'Luxury', 'Sports', 'SUV', 'Supercar', 'Muscle']
const TRANSMISSIONS = ['All', 'Automatic', 'Manual']

const CarCard = ({ car }) => (
  <div className="card group overflow-hidden">
    <div className="relative overflow-hidden bg-gradient-to-br from-sky-50 to-blue-50 h-52">
      <img
        src={car.image}
        alt={car.name}
        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
      />
      <span className="absolute top-3 left-3 bg-white/90 text-sky-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
        {car.type}
      </span>
      <span className="absolute top-3 right-3 bg-sky-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
        {car.year}
      </span>
    </div>

    <div className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{car.name}</h3>
          <p className="text-slate-400 text-sm">{car.color}</p>
        </div>
        <div className="text-right">
          <p className="text-sky-600 font-extrabold text-xl">₹{car.price.toLocaleString()}</p>
          <p className="text-slate-400 text-xs">per day</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-5">
        {[
          { icon: FiUsers,           val: `${car.seats} Seats`  },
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

const CarPage = () => {
  const [search,       setSearch]       = useState('')
  const [category,     setCategory]     = useState('All')
  const [transmission, setTransmission] = useState('All')
  const [maxPrice,     setMaxPrice]     = useState(250000)
  const [sortBy,       setSortBy]       = useState('default')

  const filtered = useMemo(() => {
    let list = [...carsData]

    if (search)
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.type.toLowerCase().includes(search.toLowerCase())
      )

    if (category !== 'All')
      list = list.filter((c) => c.category === category)

    if (transmission !== 'All')
      list = list.filter((c) => c.transmission === transmission)

    list = list.filter((c) => c.price <= maxPrice)

    if (sortBy === 'price-asc')  list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'name')       list.sort((a, b) => a.name.localeCompare(b.name))

    return list
  }, [search, category, transmission, maxPrice, sortBy])

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setTransmission('All')
    setMaxPrice(250000)
    setSortBy('default')
  }

  const hasFilters =
    search || category !== 'All' || transmission !== 'All' || maxPrice < 250000 || sortBy !== 'default'

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white pt-20">
      {/* ── Page header ── */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sky-200 text-sm font-semibold uppercase tracking-widest mb-2">Our Fleet</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Find Your Perfect Ride</h1>
          <p className="text-sky-100 max-w-lg mx-auto">
            Browse our curated collection of premium vehicles — from luxury sedans to exotic supercars.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Filters ── */}
        <div className="bg-white rounded-2xl shadow-md border border-sky-100 p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-4">

            {/* Search */}
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-400" />
              <input
                type="text"
                placeholder="Search cars…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>

            {/* Transmission */}
            <select
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              {TRANSMISSIONS.map((t) => <option key={t}>{t}</option>)}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="name">Name A–Z</option>
            </select>

            {hasFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 text-sm transition-colors"
              >
                <FiX /> Reset
              </button>
            )}
          </div>

          {/* Price slider */}
          <div className="mt-4 flex items-center gap-4">
            <span className="text-xs text-slate-500 whitespace-nowrap">Max price: ₹{maxPrice.toLocaleString()}/day</span>
            <input
              type="range"
              min={5000}
              max={250000}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="flex-1 accent-sky-500"
            />
          </div>
        </div>

        {/* ── Results count ── */}
        <p className="text-slate-500 text-sm mb-6">
          Showing <span className="font-semibold text-sky-600">{filtered.length}</span> of {carsData.length} cars
        </p>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-slate-400">
            <MdSpeed size={64} className="mx-auto mb-4 text-sky-200" />
            <p className="text-xl font-semibold mb-2">No cars found</p>
            <p className="text-sm">Try adjusting your filters.</p>
            <button onClick={resetFilters} className="mt-4 btn-primary text-sm px-6 py-2">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CarPage

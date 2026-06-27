import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiStar, FiShield, FiClock } from 'react-icons/fi'
import { MdDirectionsCar } from 'react-icons/md'
import heroImg from '../../assets/hero.png'

const stats = [
  { value: '500+', label: 'Premium Cars' },
  { value: '50K+', label: 'Happy Clients' },
  { value: '15+',  label: 'Cities' },
  { value: '4.9★', label: 'Rating' },
]

const badges = [
  { icon: FiStar,   text: 'Top Rated' },
  { icon: FiShield, text: 'Insured' },
  { icon: FiClock,  text: '24/7 Support' },
]

const HomeBanner = () => {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen pt-16 bg-gradient-to-br from-sky-50 via-white to-blue-50 overflow-hidden">

      {/* ── Decorative blobs ── */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center min-h-[calc(100vh-4rem)] py-16 gap-12">

        {/* ── Left content ── */}
        <div
          className={`flex-1 transition-all duration-700 ${
            loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}
        >
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {badges.map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold"
              >
                <Icon size={12} />
                {text}
              </span>
            ))}
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Drive Your
            <br />
            <span className="text-sky-500">Dream</span>{' '}
            <span className="relative">
              Car
              <span className="absolute -bottom-1 left-0 w-full h-1.5 bg-sky-300 rounded-full" />
            </span>
            <br />
            Today
          </h1>

          <p className="text-lg text-slate-500 max-w-lg mb-8 leading-relaxed">
            Choose from 500+ premium vehicles. Transparent pricing, zero hidden fees,
            and seamless booking — your perfect ride is just one click away.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Link
              to="/cars"
              className="btn-primary flex items-center gap-2 text-base px-8 py-4"
            >
              <MdDirectionsCar size={20} />
              Browse Cars
              <FiArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="btn-outline flex items-center gap-2 text-base px-8 py-4"
            >
              Contact Us
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-sky-100 shadow-sm text-center"
              >
                <div className="text-2xl font-bold text-sky-600">{value}</div>
                <div className="text-xs text-slate-500 mt-0.5 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right image ── */}
        <div
          className={`flex-1 flex justify-center items-center transition-all duration-700 delay-200 ${
            loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}
        >
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-sky-300/30 blur-2xl scale-110 pointer-events-none" />

            {/* Floating card */}
            <div className="absolute -top-6 -left-6 bg-white rounded-2xl px-4 py-3 shadow-lg border border-sky-100 flex items-center gap-2 z-10">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">Available Now</p>
                <p className="text-xs text-slate-400">500+ cars ready</p>
              </div>
            </div>

            <img
              src={heroImg}
              alt="Premium car"
              className="relative z-0 w-full max-w-lg drop-shadow-2xl rounded-3xl"
            />

            {/* Price tag */}
            <div className="absolute -bottom-4 -right-4 bg-sky-500 text-white rounded-2xl px-5 py-3 shadow-xl z-10">
              <p className="text-xs font-medium opacity-90">Starting from</p>
              <p className="text-xl font-extrabold">₹999<span className="text-sm font-normal">/day</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeBanner

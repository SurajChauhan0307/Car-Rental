import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter, FiYoutube,
} from 'react-icons/fi'
import logo from '../../assets/logocar.png'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Top CTA strip */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 py-10 px-4 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
          Ready to Hit the Road?
        </h2>
        <p className="text-sky-100 mb-5 max-w-md mx-auto text-sm">
          Book your dream car in minutes — no queues, no hassle.
        </p>
        <Link
          to="/cars"
          className="inline-block bg-white text-sky-600 font-bold px-8 py-3 rounded-xl hover:bg-sky-50 transition-colors text-sm shadow-lg"
        >
          Book Now
        </Link>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="DriveEasy" className="w-9 h-9 rounded-lg" />
              <span className="text-xl font-bold text-white">
                Drive<span className="text-sky-400">Easy</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              India's most trusted car rental platform. Premium cars, transparent pricing,
              and 24/7 support across 15+ cities.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FiInstagram, href: '#' },
                { icon: FiFacebook,  href: '#' },
                { icon: FiTwitter,   href: '#' },
                { icon: FiYoutube,   href: '#' },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href + Icon.name}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/',           label: 'Home'       },
                { to: '/cars',       label: 'Browse Cars' },
                { to: '/contact',    label: 'Contact Us' },
                { to: '/login',      label: 'Sign In'    },
                { to: '/signup',     label: 'Sign Up'    },
                { to: '/my-bookings',label: 'My Bookings'},
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Car types */}
          <div>
            <h4 className="text-white font-bold mb-4">Car Categories</h4>
            <ul className="space-y-2.5 text-sm">
              {['Luxury Cars', 'Sports Cars', 'SUVs', 'Supercars', 'Electric Cars', 'Muscle Cars'].map((t) => (
                <li key={t}>
                  <Link to="/cars" className="text-slate-400 hover:text-sky-400 transition-colors">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-slate-400">
                <FiMapPin className="text-sky-400 mt-0.5 shrink-0" />
                <span>BKC, Bandra (East), Mumbai, Maharashtra 400051</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <FiPhone className="text-sky-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <FiMail className="text-sky-400 shrink-0" />
                <span>support@driveeasy.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} DriveEasy. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-sky-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-sky-400 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-sky-400 cursor-pointer transition-colors">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

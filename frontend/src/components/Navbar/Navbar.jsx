import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiMenu, FiX, FiUser, FiLogOut, FiCalendar } from 'react-icons/fi'
import { MdDirectionsCar } from 'react-icons/md'
import logo from '../../assets/logocar.png'

const navLinks = [
  { to: '/',         label: 'Home' },
  { to: '/cars',     label: 'Cars' },
  { to: '/contact',  label: 'Contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen]         = useState(false)
  const [scrolled, setScrolled]     = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [dropOpen, setDropOpen]     = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const menuRef  = useRef(null)
  const dropRef  = useRef(null)

  /* ---------- scroll effect ---------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ---------- close mobile menu on route change ---------- */
  useEffect(() => {
    setIsOpen(false)
    setDropOpen(false)
    setIsLoggedIn(!!localStorage.getItem('authToken'))
  }, [location])

  /* ---------- outside-click closes menus ---------- */
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setIsOpen(false)
      if (dropRef.current  && !dropRef.current.contains(e.target))  setDropOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* ---------- storage sync ---------- */
  useEffect(() => {
    const sync = () => setIsLoggedIn(!!localStorage.getItem('authToken'))
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    setIsLoggedIn(false)
    setDropOpen(false)
    navigate('/')
  }

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md shadow-sky-100/60'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src={logo}
              alt="DriveEasy logo"
              className="h-9 w-9 object-contain rounded-lg"
            />
            <span className="text-xl font-bold text-sky-600 group-hover:text-sky-700 transition-colors">
              Drive<span className="text-slate-800">Easy</span>
            </span>
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(l.to)
                    ? 'bg-sky-100 text-sky-700'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* ── Desktop auth ── */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="relative" ref={dropRef}>
                <button
                  onClick={() => setDropOpen((p) => !p)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-medium text-sm transition-all"
                >
                  <FiUser className="text-base" />
                  My Account
                </button>
                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-sky-100 overflow-hidden">
                    <Link
                      to="/my-bookings"
                      className="flex items-center gap-2 px-4 py-3 text-sm text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                    >
                      <FiCalendar /> My Bookings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <FiLogOut /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-sm px-5 py-2">
                  Login
                </Link>
                <Link to="/signup" className="btn-primary text-sm px-5 py-2">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setIsOpen((p) => !p)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {isOpen && (
        <div
          ref={menuRef}
          className="md:hidden bg-white border-t border-sky-100 shadow-lg"
        >
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(l.to)
                    ? 'bg-sky-100 text-sky-700'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {l.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-sky-100 space-y-2">
              {isLoggedIn ? (
                <>
                  <Link
                    to="/my-bookings"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-sky-50"
                  >
                    <FiCalendar /> My Bookings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50"
                  >
                    <FiLogOut /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login"  className="block btn-outline text-center text-sm">Login</Link>
                  <Link to="/signup" className="block btn-primary text-center text-sm">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

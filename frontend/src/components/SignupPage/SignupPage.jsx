import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi'
import { toast } from 'react-toastify'
import axios from 'axios'
import logo from '../../assets/logocar.png'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

const InputField = ({ icon: Icon, label, name, type = 'text', placeholder, value, onChange, rightElement }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
      {label}
    </label>
    <div className="relative">
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-400 text-base" />
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full pl-10 pr-10 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
      />
      {rightElement && (
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightElement}</div>
      )}
    </div>
  </div>
)

const SignupPage = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
  })
  const [showPass,    setShowPass]    = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading,     setLoading]     = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const validate = () => {
    if (!form.name.trim())       { toast.warning('Name is required.');               return false }
    if (!form.email.trim())      { toast.warning('Email is required.');              return false }
    if (!/\S+@\S+\.\S+/.test(form.email)) { toast.warning('Enter a valid email.');  return false }
    if (!form.phone.trim())      { toast.warning('Phone number is required.');       return false }
    if (form.password.length < 6){ toast.warning('Password must be ≥ 6 characters.'); return false }
    if (form.password !== form.confirmPassword) {
      toast.warning('Passwords do not match.'); return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const { confirmPassword, ...payload } = form
      const res = await axios.post(`${BACKEND}/api/auth/register`, payload)
      if (res.data.success) {
        toast.success('Account created! Please login.')
        navigate('/login')
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-50 flex items-center justify-center px-4 pt-16 pb-10">

      <div className="absolute top-20 right-10 w-72 h-72 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl shadow-sky-100/60 border border-sky-100 p-8 sm:p-10">

          {/* Logo */}
          <div className="flex flex-col items-center mb-7">
            <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-4">
              <img src={logo} alt="DriveEasy" className="w-10 h-10 object-contain" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-800">Create Account</h1>
            <p className="text-slate-400 text-sm mt-1">Join DriveEasy and hit the road</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              icon={FiUser} label="Full Name" name="name"
              placeholder="John Doe" value={form.name} onChange={handleChange}
            />
            <InputField
              icon={FiMail} label="Email" name="email" type="email"
              placeholder="you@example.com" value={form.email} onChange={handleChange}
            />
            <InputField
              icon={FiPhone} label="Phone" name="phone" type="tel"
              placeholder="+91 98765 43210" value={form.phone} onChange={handleChange}
            />

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-400 text-base" />
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-500"
                >
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                Confirm Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-400 text-base" />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-500"
                >
                  {showConfirm ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <p className="text-xs text-slate-400">
              By signing up you agree to our{' '}
              <span className="text-sky-500 cursor-pointer hover:underline">Terms of Service</span>{' '}
              and{' '}
              <span className="text-sky-500 cursor-pointer hover:underline">Privacy Policy</span>.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 text-base flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Creating account…
                </>
              ) : (
                <>
                  Create Account <FiArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-sky-100" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-slate-400">Already have an account?</span>
            </div>
          </div>

          <Link
            to="/login"
            className="btn-outline w-full flex items-center justify-center gap-2 text-sm py-3"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SignupPage

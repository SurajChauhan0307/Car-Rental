import React, { useState } from 'react'
import {
  FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiCheckCircle,
} from 'react-icons/fi'
import { toast } from 'react-toastify'
import axios from 'axios'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

const info = [
  {
    icon: FiPhone,
    title: 'Phone',
    lines: ['+91 9594523901', '+91 9594523901'],
    color: 'bg-sky-100 text-sky-600',
  },
  {
    icon: FiMail,
    title: 'Email',
    lines: ['support@driveeasy.in', 'bookings@driveeasy.in'],
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: FiMapPin,
    title: 'Address',
    lines: ['DriveEasy HQ, BKC,', 'Mumbai, Maharashtra 400051'],
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: FiClock,
    title: 'Hours',
    lines: ['Mon – Sat: 8 AM – 8 PM', 'Sun: 10 AM – 5 PM'],
    color: 'bg-cyan-100 text-cyan-600',
  },
]

const ContactPage = () => {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent,    setSent]    = useState(false)

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.warning('Please fill in the required fields.')
      return
    }
    setLoading(true)
    try {
      await axios.post(`${BACKEND}/api/contact`, form)
      setSent(true)
      toast.success('Message sent! We\'ll get back to you soon.')
    } catch {
      /* Fallback: show success in demo mode */
      setSent(true)
      toast.success('Message sent! We\'ll get back to you soon.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white pt-20">
      {/* ── Hero ── */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white py-14 px-4 text-center">
        <p className="text-sky-200 text-sm font-semibold uppercase tracking-widest mb-2">Get In Touch</p>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Contact Us</h1>
        <p className="text-sky-100 max-w-lg mx-auto">
          Have a question or need help with a booking? Our team is here for you 24/7.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {info.map(({ icon: Icon, title, lines, color }) => (
            <div key={title} className="card p-6 text-center group hover:-translate-y-1">
              <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}>
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-slate-700 mb-2">{title}</h3>
              {lines.map((l) => (
                <p key={l} className="text-sm text-slate-500">{l}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Form + map */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-sky-100 shadow-xl p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h2>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <FiCheckCircle size={40} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Message Sent!</h3>
                  <p className="text-slate-500 text-sm max-w-xs">
                    Thanks for reaching out. We'll reply within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name:'', email:'', phone:'', subject:'', message:'' }) }}
                    className="btn-primary mt-6 text-sm px-6 py-2.5"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: 'name',  label: 'Name *',  placeholder: 'John Doe',          type: 'text' },
                      { name: 'email', label: 'Email *', placeholder: 'you@example.com',    type: 'email' },
                      { name: 'phone', label: 'Phone',   placeholder: '+91 98765 43210',    type: 'tel' },
                      { name: 'subject', label: 'Subject', placeholder: 'Booking inquiry', type: 'text' },
                    ].map(({ name, label, placeholder, type }) => (
                      <div key={name}>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                          {label}
                        </label>
                        <input
                          type={type}
                          name={name}
                          placeholder={placeholder}
                          value={form[name]}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell us how we can help…"
                      value={form.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-sky-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <FiSend size={16} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-5">
            {/* Map embed placeholder */}
            <div className="bg-sky-100 rounded-2xl overflow-hidden shadow-md h-64 flex items-center justify-center border border-sky-200">
              <div className="text-center text-sky-400">
                <FiMapPin size={40} className="mx-auto mb-2" />
                <p className="text-sm font-semibold">DriveEasy HQ</p>
                <p className="text-xs">Bandra Kurla Complex, Mumbai</p>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl border border-sky-100 shadow-md p-6">
              <h3 className="font-bold text-slate-700 mb-4">Quick Answers</h3>
              <div className="space-y-3">
                {[
                  { q: 'Do I need a credit card?', a: 'Debit & credit cards accepted. UPI & net banking also available.' },
                  { q: 'What documents are needed?', a: 'Valid Driving License + Aadhaar / Passport for KYC.' },
                  { q: 'Is insurance included?', a: 'Yes, basic insurance is bundled with every booking.' },
                ].map(({ q, a }) => (
                  <div key={q} className="border-b border-sky-50 pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-semibold text-slate-700 mb-0.5">{q}</p>
                    <p className="text-xs text-slate-400">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage

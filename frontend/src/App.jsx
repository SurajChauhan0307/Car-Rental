import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import HomeBanner from './components/HomeBanner/HomeBanner'
import HomeCars from './components/HomeCars/HomeCars'
import CarPage from './components/CarPage/CarPage'
import CarDetailPage from './components/CarDetailPage/CarDetailPage'
import LoginPage from './components/LoginPage/LoginPage'
import SignupPage from './components/SignupPage/SignupPage'
import ContactPage from './components/ContactPage/ContactPage'
import MyBookings from './components/MyBookings/MyBookings'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const HomePage = () => (
  <>
    <HomeBanner />
    <HomeCars />
  </>
)

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-sky-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"           element={<HomePage />} />
          <Route path="/cars"       element={<CarPage />} />
          <Route path="/cars/:id"   element={<CarDetailPage />} />
          <Route path="/contact"    element={<ContactPage />} />
          <Route path="/login"      element={<LoginPage />} />
          <Route path="/signup"     element={<SignupPage />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </div>
  )
}

export default App

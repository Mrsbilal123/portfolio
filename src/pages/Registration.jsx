
import React, { useState } from 'react'
import Navbar from '../components/Navbar'

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
  FaCheckCircle,
  FaShieldAlt,
  FaGoogle,
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaCalendarAlt,
  FaVenusMars
} from 'react-icons/fa'

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    gender: '',
    dob: '',
    password: '',
    confirmPassword: '',
    terms: false
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (!form.terms) {
      setError('Please accept the Terms & Conditions.')
      return
    }

    setSuccess('Registration form submitted successfully!')

    setForm({
      fullName: '',
      username: '',
      email: '',
      phone: '',
      gender: '',
      dob: '',
      password: '',
      confirmPassword: '',
      terms: false
    })
  }

  const benefits = [
    'Create your personal account',
    'Explore projects and creative work',
    'Connect with a growing community',
    'Enjoy a secure experience',
    'Access your personalized profile'
  ]

  const inputStyle =
    'w-full p-4 pl-12 rounded-xl bg-[#130d20]/80 border border-purple-500/20 text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition duration-300'

  const labelStyle =
    'block text-sm font-semibold text-gray-300 mb-3'

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[#0a0612] text-white px-5 sm:px-8 py-16 md:py-24">

        {/* Background Effects */}
        <div className="absolute top-20 left-[-100px] w-80 h-80 bg-purple-700/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-20 right-[-100px] w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-fuchsia-600/10 blur-[140px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 max-w-[1150px] mx-auto">

          {/* Page Heading */}
          <section className="text-center mb-14">

            <span className="text-xs uppercase tracking-[5px] text-cyan-400">
              Join Our Community
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-5">
              Create <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">Account.</span>
            </h1>

            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto mt-6 rounded-full"></div>

            <p className="text-gray-400 max-w-xl mx-auto mt-6 text-sm sm:text-base leading-7">
              Create your account and become part of a creative
              journey filled with ideas, projects and possibilities.
            </p>

          </section>

          {/* Main Grid */}
          <section className="grid lg:grid-cols-2 gap-7 items-start">

            {/* LEFT SIDE */}
            <div className="bg-white/[0.04] backdrop-blur-xl border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(139,92,246,0.08)]">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <FaShieldAlt size={21} />
                </div>

                <div>
                  <p className="text-xs text-cyan-400 uppercase tracking-widest">
                    Why Join Us
                  </p>

                  <h2 className="text-xl sm:text-2xl font-bold mt-1">
                    Your New Journey
                  </h2>
                </div>

              </div>

              <div className="bg-gradient-to-br from-purple-600/15 to-cyan-500/5 border border-purple-400/20 rounded-2xl p-6 mb-7">

                <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                  Build Your
                  <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    Digital Identity.
                  </span>
                </h3>

                <p className="text-sm text-gray-400 leading-7 mt-4">
                  Create your personal account and unlock a better
                  way to explore, connect and experience digital creativity.
                </p>

              </div>

              <div className="space-y-5">

                <p className="text-xs uppercase tracking-[3px] text-cyan-400">
                  Membership Benefits
                </p>

                {benefits.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">

                    <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center text-cyan-400">
                      <FaCheckCircle size={15} />
                    </div>

                    <p className="text-sm text-gray-300">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

              <div className="mt-10 pt-7 border-t border-white/10 space-y-4">

                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <FaShieldAlt className="text-cyan-400" />
                  Your privacy matters to us
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <FaCheckCircle className="text-purple-400" />
                  Simple and secure registration experience
                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="bg-white/[0.04] backdrop-blur-xl border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(139,92,246,0.08)]">

              <div className="text-center mb-9">

                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-purple-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <FaUserPlus size={23} />
                </div>

                <h2 className="text-2xl font-bold mt-5">
                  Sign Up
                </h2>

                <p className="text-sm text-gray-400 mt-2">
                  Fill in your details to create your account.
                </p>

              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>

                {/* Full Name */}
                <div>
                  <label className={labelStyle}>Full Name</label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                    <input
                      type="text"
                      name="fullName"
                      required
                      maxLength={60}
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className={labelStyle}>Username</label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                    <input
                      type="text"
                      name="username"
                      required
                      maxLength={30}
                      value={form.username}
                      onChange={handleChange}
                      placeholder="Choose a username"
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className={labelStyle}>Email Address</label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className={labelStyle}>Phone Number</label>

                  <div className="relative">
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Gender + DOB */}
                <div className="grid sm:grid-cols-2 gap-4">

                  <div>
                    <label className={labelStyle}>Gender</label>

                    <div className="relative">
                      <FaVenusMars className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none" />

                      <select
                        name="gender"
                        required
                        value={form.gender}
                        onChange={handleChange}
                        className={`${inputStyle} appearance-none`}
                      >
                        <option value="" disabled>Select Gender</option>
                        <option className="bg-[#130d20]" value="Male">Male</option>
                        <option className="bg-[#130d20]" value="Female">Female</option>
                        <option className="bg-[#130d20]" value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelStyle}>Date of Birth</label>

                    <div className="relative">
                      <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none" />

                      <input
                        type="date"
                        name="dob"
                        required
                        max={new Date().toISOString().split('T')[0]}
                        value={form.dob}
                        onChange={handleChange}
                        className={`${inputStyle} [color-scheme:dark]`}
                      />
                    </div>
                  </div>

                </div>

                {/* Password */}
                <div>
                  <label className={labelStyle}>Password</label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      required
                      minLength={8}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      className={`${inputStyle} pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition"
                    >
                      {showPassword ? <FaEyeSlash size={17} /> : <FaEye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className={labelStyle}>Confirm Password</label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      required
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      className={`${inputStyle} pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition"
                    >
                      {showConfirmPassword ? <FaEyeSlash size={17} /> : <FaEye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3">

                  <input
                    type="checkbox"
                    name="terms"
                    checked={form.terms}
                    onChange={handleChange}
                    className="accent-purple-500 w-4 h-4 mt-1"
                  />

                  <label className="text-xs text-gray-400 leading-6">
                    I agree to the{' '}
                    <a href="/terms" className="text-cyan-400 hover:underline">
                      Terms & Conditions
                    </a>
                    {' '}and{' '}
                    <a href="/privacy" className="text-cyan-400 hover:underline">
                      Privacy Policy
                    </a>.
                  </label>

                </div>

                {/* Error */}
                {error && (
                  <p role="alert" className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    {error}
                  </p>
                )}

                {/* Success */}
                {success && (
                  <p role="status" className="text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    {success}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-purple-500/20 hover:shadow-cyan-500/20 hover:-translate-y-1 transition duration-300"
                >
                  Create Account
                  <FaUserPlus />
                </button>

              </form>

              {/* Login Link */}
              <p className="text-center text-gray-400 text-sm mt-7">
                Already have an account?{' '}
                <a href="/login" className="text-cyan-400 font-bold hover:underline">
                  Login Here
                </a>
              </p>

              {/* Social Registration */}
              <div className="mt-8">

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-white/10"></div>

                  <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                    Or continue with
                  </span>

                  <div className="flex-1 h-px bg-white/10"></div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-6">

                  {[
                    { icon: FaGoogle, name: 'Google' },
                    { icon: FaGithub, name: 'GitHub' },
                    { icon: FaLinkedin, name: 'LinkedIn' }
                  ].map((social) => {
                    const Icon = social.icon

                    return (
                      <button
                        key={social.name}
                        type="button"
                        aria-label={`Continue with ${social.name}`}
                        className="flex items-center justify-center py-4 rounded-xl bg-purple-500/5 border border-purple-500/20 text-gray-400 hover:bg-purple-500/20 hover:text-cyan-400 hover:border-cyan-400/40 transition duration-300"
                      >
                        <Icon size={19} />
                      </button>
                    )
                  })}

                </div>

              </div>

              <div className="mt-8 text-center">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Designed for a better experience
                </p>
              </div>

            </div>

          </section>
        </div>
      </main>
    </>
  )
}

export default Registration

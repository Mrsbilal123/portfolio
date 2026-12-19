
import React, { useState } from 'react'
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
  FaVenusMars,
  FaTerminal
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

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
    'w-full p-4 pl-12 rounded-lg bg-[#07090A] border border-[#2A3539] text-white placeholder-[#66766E] outline-none focus:border-[#B6FF3B] focus:shadow-[0_0_15px_rgba(182,255,59,0.08)] transition duration-300 font-[JetBrains_Mono,monospace] text-sm'

  const labelStyle =
    'block text-sm font-semibold text-[#C3CEC7] mb-3 font-[JetBrains_Mono,monospace]'

  const socialLinks = [
    { icon: FaGoogle, name: 'Google' },
    { icon: FaGithub, name: 'GitHub' },
    { icon: FaLinkedin, name: 'LinkedIn' }
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07090A] text-[#E9F1EC] px-5 sm:px-8 py-16 md:py-24">

      {/* Background Effects */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#8FA39A 1px, transparent 1px), linear-gradient(90deg, #8FA39A 1px, transparent 1px)',
          backgroundSize: '55px 55px'
        }}
      />

      <div className="absolute top-20 left-[-100px] w-80 h-80 bg-[#B6FF3B]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-[-100px] w-80 h-80 bg-[#3BE8FF]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#B6FF3B]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1250px] mx-auto">

        {/* Page Heading */}
        <section className="text-center mb-14">

          <span className="inline-flex items-center gap-3 text-[10px] sm:text-xs uppercase tracking-[3px] sm:tracking-[5px] text-[#B6FF3B] border border-[#B6FF3B]/30 bg-[#B6FF3B]/5 px-5 py-3 rounded-full font-['JetBrains_Mono',monospace]">
            <FaTerminal />
            Join Our Community
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mt-7 font-['Syne',sans-serif]">
            Create <span className="text-[#B6FF3B]">Account.</span>
          </h1>

          <div className="w-20 h-[3px] bg-gradient-to-r from-[#B6FF3B] to-[#3BE8FF] mx-auto mt-7 rounded-full" />

          <p className="text-[#8FA39A] max-w-xl mx-auto mt-7 text-sm sm:text-base leading-8 font-['JetBrains_Mono',monospace]">
            Create your account and become part of a creative journey filled with ideas, projects and possibilities.
          </p>

        </section>

        {/* Main Grid */}
        <section className="grid lg:grid-cols-2 gap-7 items-start">

          {/* LEFT SIDE */}
          <div className="relative bg-[#0E1214]/90 backdrop-blur-xl border border-[#2A3539] rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(182,255,59,0.03)]">

            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#B6FF3B] to-transparent" />

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-12 bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 rounded-xl flex items-center justify-center text-[#B6FF3B]">
                <FaShieldAlt size={21} />
              </div>

              <div>
                <p className="text-[10px] text-[#B6FF3B] uppercase tracking-[3px] font-['JetBrains_Mono',monospace]">
                  // Why Join Us
                </p>

                <h2 className="text-xl sm:text-2xl font-bold mt-1 font-['Syne',sans-serif]">
                  Your New Journey
                </h2>
              </div>

            </div>

            {/* Identity Card */}
            <div className="bg-[#07090A] border border-[#2A3539] rounded-xl p-6 mb-7">

              <span className="text-[#3BE8FF] text-[10px] tracking-widest uppercase font-['JetBrains_Mono',monospace]">
                &lt; Build / Create / Connect &gt;
              </span>

              <h3 className="text-2xl sm:text-3xl font-black leading-tight mt-5 font-['Syne',sans-serif]">
                Build Your
                <span className="block text-[#B6FF3B]">
                  Digital Identity.
                </span>
              </h3>

              <p className="text-sm text-[#8FA39A] leading-7 mt-4 font-['JetBrains_Mono',monospace]">
                Create your personal account and unlock a better way to explore, connect and experience digital creativity.
              </p>

              <div className="mt-6 flex gap-2">
                <div className="h-1 w-12 rounded-full bg-[#B6FF3B]" />
                <div className="h-1 w-6 rounded-full bg-[#3BE8FF]" />
                <div className="h-1 w-3 rounded-full bg-[#FF5C7A]" />
              </div>

            </div>

            {/* Benefits */}
            <div className="space-y-5">

              <p className="text-[10px] uppercase tracking-[3px] text-[#3BE8FF] font-['JetBrains_Mono',monospace]">
                // Membership Benefits
              </p>

              {benefits.map((item, index) => (
                <div key={index} className="flex items-center gap-4">

                  <div className="w-9 h-9 rounded-lg bg-[#B6FF3B]/10 border border-[#B6FF3B]/20 flex items-center justify-center text-[#B6FF3B] flex-shrink-0">
                    <FaCheckCircle size={15} />
                  </div>

                  <p className="text-sm text-[#C3CEC7]">
                    {item}
                  </p>

                </div>
              ))}

            </div>

            {/* Trust */}
            <div className="mt-10 pt-7 border-t border-[#2A3539] space-y-4">

              <div className="flex items-center gap-3 text-xs text-[#8FA39A] font-['JetBrains_Mono',monospace]">
                <FaShieldAlt className="text-[#B6FF3B]" />
                Your privacy matters to us
              </div>

              <div className="flex items-center gap-3 text-xs text-[#8FA39A] font-['JetBrains_Mono',monospace]">
                <FaCheckCircle className="text-[#3BE8FF]" />
                Simple and secure registration experience
              </div>

            </div>

          </div>

          {/* RIGHT SIDE: REGISTRATION FORM */}
          <div className="relative bg-[#0E1214]/90 backdrop-blur-xl border border-[#2A3539] rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(59,232,255,0.04)] overflow-hidden">

            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#3BE8FF] to-transparent" />

            <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#3BE8FF]/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10">

              {/* Form Heading */}
              <div className="text-center mb-9">

                <div className="w-16 h-16 mx-auto bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 rounded-xl flex items-center justify-center text-[#B6FF3B]">
                  <FaUserPlus size={23} />
                </div>

                <p className="text-[10px] text-[#B6FF3B] uppercase tracking-[3px] mt-6 font-['JetBrains_Mono',monospace]">
                  // New User
                </p>

                <h2 className="text-3xl font-bold mt-3 font-['Syne',sans-serif]">
                  Sign <span className="text-[#B6FF3B]">Up.</span>
                </h2>

                <p className="text-sm text-[#8FA39A] mt-3 font-['JetBrains_Mono',monospace]">
                  Fill in your details to create your account.
                </p>

              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>

                {/* Full Name */}
                <div>
                  <label className={labelStyle}>Full Name</label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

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
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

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
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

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
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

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
                      <FaVenusMars className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B] pointer-events-none" />

                      <select
                        name="gender"
                        required
                        value={form.gender}
                        onChange={handleChange}
                        className={`${inputStyle} appearance-none`}
                      >
                        <option value="" disabled>Select Gender</option>
                        <option className="bg-[#0E1214]" value="Male">Male</option>
                        <option className="bg-[#0E1214]" value="Female">Female</option>
                        <option className="bg-[#0E1214]" value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelStyle}>Date of Birth</label>

                    <div className="relative">
                      <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B] pointer-events-none" />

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
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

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
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8FA39A] hover:text-[#B6FF3B] transition"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <FaEyeSlash size={17} /> : <FaEye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className={labelStyle}>Confirm Password</label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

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
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8FA39A] hover:text-[#B6FF3B] transition"
                      aria-label="Toggle confirm password visibility"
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
                    className="accent-[#B6FF3B] w-4 h-4 mt-1"
                  />

                  <label className="text-xs text-[#8FA39A] leading-6">
                    I agree to the{' '}
                    <a href="/terms" className="text-[#3BE8FF] hover:text-[#B6FF3B]">
                      Terms & Conditions
                    </a>
                    {' '}and{' '}
                    <a href="/privacy" className="text-[#3BE8FF] hover:text-[#B6FF3B]">
                      Privacy Policy
                    </a>.
                  </label>

                </div>

                {/* Error */}
                {error && (
                  <p role="alert" className="text-sm text-[#FF5C7A] bg-[#FF5C7A]/10 border border-[#FF5C7A]/20 rounded-lg p-3">
                    {error}
                  </p>
                )}

                {/* Success */}
                {success && (
                  <p role="status" className="text-sm text-[#B6FF3B] bg-[#B6FF3B]/10 border border-[#B6FF3B]/20 rounded-lg p-3">
                    {success}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#B6FF3B] text-[#07090A] py-4 rounded-lg font-bold hover:bg-[#d0ff80] hover:-translate-y-1 transition duration-300 font-['JetBrains_Mono',monospace]"
                >
                  Create Account
                  <FaUserPlus />
                </button>

              </form>

              {/* Login Link */}
              <p className="text-center text-[#8FA39A] text-sm mt-7 font-['JetBrains_Mono',monospace]">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-[#B6FF3B] font-bold hover:text-[#3BE8FF] transition"
                >
                  Login Here
                </Link>
              </p>

              {/* Social Registration */}
              <div className="mt-8">

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-[#2A3539]" />

                  <span className="text-[10px] text-[#66766E] uppercase tracking-widest font-['JetBrains_Mono',monospace]">
                    Or continue with
                  </span>

                  <div className="flex-1 h-px bg-[#2A3539]" />
                </div>

                <div className="grid grid-cols-3 gap-3 mt-6">

                  {socialLinks.map((social) => {
                    const Icon = social.icon

                    return (
                      <button
                        key={social.name}
                        type="button"
                        aria-label={`Continue with ${social.name}`}
                        className="flex items-center justify-center py-4 rounded-lg bg-[#07090A] border border-[#2A3539] text-[#8FA39A] hover:text-[#B6FF3B] hover:border-[#B6FF3B]/50 hover:-translate-y-1 transition duration-300"
                      >
                        <Icon size={19} />
                      </button>
                    )
                  })}

                </div>

              </div>

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-[10px] text-[#66766E] uppercase tracking-[3px] font-['JetBrains_Mono',monospace]">
                  Designed for a better experience
                </p>

                <div className="w-12 h-[2px] bg-gradient-to-r from-[#B6FF3B] to-[#3BE8FF] mx-auto mt-4 rounded-full" />
              </div>

            </div>
          </div>

        </section>
      </div>
    </main>
  )
}

export default Registration

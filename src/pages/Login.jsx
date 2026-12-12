
import React, { useState, useEffect } from 'react'
import Navbar from '../Components/Navbar'

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
  FaCheckCircle,
  FaShieldAlt,
  FaGoogle,
  FaGithub,
  FaLinkedin,
  FaQuoteLeft,
  FaStar,
  FaPaperPlane,
  FaTimes,
  FaTrash
} from 'react-icons/fa'

const Login = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [showReviewForm, setShowReviewForm] = useState(false)

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_reviews')

      return saved ? JSON.parse(saved) : [
        {
          id: 1,
          name: 'Abdullah',
          role: 'Client',
          text: 'A perfect blend of clean code and stunning design. Every project feels polished and professional.',
          rating: 5
        }
      ]
    } catch {
      return []
    }
  })

  const [form, setForm] = useState({
    name: '',
    role: 'Client',
    text: '',
    rating: 5
  })

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })

  const [error, setError] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem('portfolio_reviews', JSON.stringify(reviews))
    } catch {
      console.error('Unable to save reviews.')
    }
  }, [reviews])

  const handleSubmitReview = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.text.trim()) {
      setError('Please enter your name and review.')
      return
    }

    const newReview = {
      id: Date.now(),
      name: form.name.trim(),
      role: form.role.trim() || 'Client',
      text: form.text.trim(),
      rating: form.rating
    }

    setReviews(prev => [newReview, ...prev])

    setForm({
      name: '',
      role: 'Client',
      text: '',
      rating: 5
    })

    setError('')
    setShowReviewForm(false)
  }

  const handleDeleteReview = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setReviews(prev => prev.filter(review => review.id !== id))
    }
  }

  const handleLogin = (e) => {
    e.preventDefault()

    console.log('Login Data:', loginData)

    alert('Frontend ready! Connect your backend for actual login.')
  }

  const socialLinks = [
    { icon: FaGoogle, name: 'Google' },
    { icon: FaGithub, name: 'GitHub' },
    { icon: FaLinkedin, name: 'LinkedIn' }
  ]

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[#080b14] text-white px-5 sm:px-8 py-16 md:py-24">

        {/* Background Effects */}

        <div className="absolute top-20 left-[-120px] w-[350px] h-[350px] bg-[#02c1d3]/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="absolute top-[450px] right-[-100px] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none"></div>

        <div className="absolute bottom-0 left-[35%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>


        <div className="relative z-10 max-w-[1200px] mx-auto">

          {/* Heading */}

          <section className="text-center mb-16">

            <span className="inline-block text-xs uppercase tracking-[5px] text-[#02c1d3] border border-[#02c1d3]/30 bg-[#02c1d3]/5 px-5 py-2 rounded-full">
              Your Account
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-7">
              Welcome <span className="bg-gradient-to-r from-[#02c1d3] to-purple-500 bg-clip-text text-transparent">Back.</span>
            </h1>

            <div className="w-20 h-[3px] bg-gradient-to-r from-[#02c1d3] to-purple-500 mx-auto mt-7 rounded-full"></div>

            <p className="text-gray-400 max-w-xl mx-auto mt-7 text-sm sm:text-base leading-8">
              Sign in to continue your journey and explore projects,
              ideas and creative work.
            </p>

          </section>


          {/* Main Grid */}

          <section className="grid lg:grid-cols-2 gap-7 items-start">


            {/* LEFT: REVIEWS */}

            <div className="bg-white/[0.035] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(2,193,211,0.04)]">

              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#02c1d3] to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <FaQuoteLeft size={21} />
                  </div>

                  <div>

                    <p className="text-xs text-[#02c1d3] uppercase tracking-widest">
                      Feedback
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold mt-1">
                      Client Reviews
                    </h2>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(!showReviewForm)
                    setError('')
                  }}
                  className="flex items-center gap-2 text-xs font-bold px-4 py-3 rounded-xl bg-gradient-to-r from-[#02c1d3] to-purple-600 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition duration-300"
                >
                  {showReviewForm ? (
                    <>
                      <FaTimes />
                      Cancel
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Write Review
                    </>
                  )}
                </button>

              </div>


              {/* Review Form */}

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  showReviewForm
                    ? 'max-h-[600px] opacity-100 mb-7'
                    : 'max-h-0 opacity-0 mb-0'
                }`}
              >

                <form
                  onSubmit={handleSubmitReview}
                  className="bg-[#0b1220] border border-[#02c1d3]/20 rounded-2xl p-5 space-y-4"
                >

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    <input
                      type="text"
                      placeholder="Your name"
                      maxLength={50}
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-[#02c1d3] focus:shadow-[0_0_12px_rgba(2,193,211,0.12)] transition"
                    />

                    <input
                      type="text"
                      placeholder="Your role"
                      maxLength={30}
                      value={form.role}
                      onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                      }
                      className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-[#02c1d3] transition"
                    />

                  </div>

                  <textarea
                    rows="3"
                    placeholder="Write your review..."
                    maxLength={500}
                    value={form.text}
                    onChange={(e) =>
                      setForm({ ...form, text: e.target.value })
                    }
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none resize-none focus:border-[#02c1d3] transition"
                  ></textarea>


                  {/* Rating */}

                  <div className="flex items-center gap-3 flex-wrap">

                    <span className="text-xs text-gray-400">
                      Your Rating:
                    </span>

                    <div className="flex gap-2">

                      {[1, 2, 3, 4, 5].map((star) => (

                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setForm({ ...form, rating: star })
                          }
                          className="hover:scale-125 transition"
                        >
                          <FaStar
                            size={18}
                            className={
                              star <= form.rating
                                ? 'text-yellow-400'
                                : 'text-gray-600'
                            }
                          />
                        </button>

                      ))}

                    </div>

                  </div>

                  {error && (
                    <p className="text-xs text-red-400">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#02c1d3] to-purple-600 py-3 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition"
                  >
                    Submit Review
                  </button>

                </form>

              </div>


              {/* Reviews List */}

              <div className="space-y-4 max-h-[440px] overflow-y-auto pr-2 custom-scrollbar">

                {reviews.length === 0 ? (

                  <p className="text-center text-gray-400 text-sm py-10">
                    No reviews yet. Be the first to share your experience!
                  </p>

                ) : (

                  reviews.map((review) => (

                    <div
                      key={review.id}
                      className="relative bg-white/[0.035] border border-white/10 rounded-2xl p-5 hover:border-[#02c1d3]/40 hover:bg-white/[0.055] transition duration-300 group"
                    >

                      <button
                        type="button"
                        onClick={() => handleDeleteReview(review.id)}
                        aria-label="Delete review"
                        className="absolute top-4 right-4 text-gray-500 hover:text-red-400 transition"
                      >
                        <FaTrash size={13} />
                      </button>

                      <p className="text-sm text-gray-300 leading-7 italic pr-6 mb-6">
                        "{review.text}"
                      </p>

                      <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#02c1d3] to-purple-600 flex items-center justify-center font-bold flex-shrink-0">
                          {review.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="flex-1 min-w-0">

                          <h3 className="text-sm font-bold text-white">
                            {review.name}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1">
                            {review.role}
                          </p>

                        </div>

                        <div className="flex gap-1">

                          {[1, 2, 3, 4, 5].map((star) => (

                            <FaStar
                              key={star}
                              size={11}
                              className={
                                star <= review.rating
                                  ? 'text-yellow-400'
                                  : 'text-gray-700'
                              }
                            />

                          ))}

                        </div>

                      </div>

                    </div>

                  ))

                )}

              </div>


              {/* Trust Information */}

              <div className="mt-8 pt-6 border-t border-white/10 space-y-4">

                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <FaShieldAlt className="text-[#02c1d3]" />
                  Secure and private experience
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <FaCheckCircle className="text-[#02c1d3]" />
                  Your information deserves protection
                </div>

              </div>

            </div>



            {/* RIGHT: LOGIN */}

            <div className="relative bg-white/[0.035] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-9 shadow-[0_0_50px_rgba(2,193,211,0.06)] overflow-hidden">

              {/* Card Glow */}

              <div className="absolute -top-24 -right-24 w-56 h-56 bg-purple-600/10 blur-[90px] rounded-full pointer-events-none"></div>

              <div className="relative z-10">

                {/* Login Heading */}

                <div className="text-center mb-10">

                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#02c1d3] to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <FaSignInAlt size={25} />
                  </div>

                  <h2 className="text-3xl font-bold mt-6">
                    Sign <span className="text-[#02c1d3]">In.</span>
                  </h2>

                  <p className="text-sm text-gray-400 mt-3">
                    Enter your details to access your account.
                  </p>

                </div>


                {/* Login Form */}

                <form
                  className="space-y-6"
                  onSubmit={handleLogin}
                >

                  {/* Email */}

                  <div>

                    <label className="block text-sm font-semibold text-gray-300 mb-3">
                      Email Address
                    </label>

                    <div className="relative">

                      <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#02c1d3]" />

                      <input
                        type="email"
                        required
                        value={loginData.email}
                        onChange={(e) =>
                          setLoginData({
                            ...loginData,
                            email: e.target.value
                          })
                        }
                        placeholder="Enter your email"
                        className="w-full p-4 pl-12 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-[#02c1d3] focus:shadow-[0_0_15px_rgba(2,193,211,0.12)] transition duration-300"
                      />

                    </div>

                  </div>


                  {/* Password */}

                  <div>

                    <label className="block text-sm font-semibold text-gray-300 mb-3">
                      Password
                    </label>

                    <div className="relative">

                      <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#02c1d3]" />

                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({
                            ...loginData,
                            password: e.target.value
                          })
                        }
                        placeholder="Enter your password"
                        className="w-full p-4 pl-12 pr-12 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-[#02c1d3] focus:shadow-[0_0_15px_rgba(2,193,211,0.12)] transition duration-300"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#02c1d3] transition"
                      >
                        {showPassword
                          ? <FaEyeSlash size={17} />
                          : <FaEye size={17} />
                        }
                      </button>

                    </div>

                  </div>


                  {/* Remember + Forgot */}

                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

                    <label className="flex items-center gap-2 text-gray-400 cursor-pointer">

                      <input
                        type="checkbox"
                        className="accent-[#02c1d3] w-4 h-4"
                      />

                      Remember me

                    </label>

                    <a
                      href="/forgot-password"
                      className="text-[#02c1d3] hover:text-purple-400 transition"
                    >
                      Forgot Password?
                    </a>

                  </div>


                  {/* Login Button */}

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#02c1d3] to-purple-600 py-4 rounded-xl font-bold text-white shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/30 hover:-translate-y-1 transition duration-300"
                  >
                    Login
                    <FaSignInAlt />
                  </button>

                </form>


                {/* Register */}

                <p className="text-center text-gray-400 text-sm mt-8">

                  Don't have an account?{' '}

                  <a
                    href="/registration"
                    className="text-[#02c1d3] font-bold hover:text-purple-400 transition"
                  >
                    Register Here
                  </a>

                </p>


                {/* Social Login */}

                <div className="mt-9">

                  <div className="flex items-center gap-4">

                    <div className="flex-1 h-px bg-white/10"></div>

                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                      Or continue with
                    </span>

                    <div className="flex-1 h-px bg-white/10"></div>

                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-6">

                    {socialLinks.map((social) => {

                      const Icon = social.icon

                      return (

                        <button
                          key={social.name}
                          type="button"
                          aria-label={`Continue with ${social.name}`}
                          className="flex items-center justify-center py-4 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-[#02c1d3] hover:border-[#02c1d3]/50 hover:bg-[#02c1d3]/5 hover:-translate-y-1 transition duration-300"
                        >
                          <Icon size={20} />
                        </button>

                      )

                    })}

                  </div>

                </div>


                {/* Footer */}

                <div className="mt-9 text-center">

                  <p className="text-[10px] text-gray-500 uppercase tracking-[3px]">
                    Designed for a better experience
                  </p>

                  <div className="w-12 h-[2px] bg-gradient-to-r from-[#02c1d3] to-purple-600 mx-auto mt-4 rounded-full"></div>

                </div>

              </div>

            </div>

          </section>

        </div>

      </main>


      {/* Custom Scrollbar */}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(#02c1d3, #9333ea);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #02c1d3;
        }
      `}</style>

    </>
  )
}

export default Login

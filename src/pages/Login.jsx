
import React, { useState, useEffect } from 'react'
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
  FaTrash,
  FaTerminal
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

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
    <main className="relative min-h-screen overflow-hidden bg-[#07090A] text-[#E9F1EC] px-5 sm:px-8 py-16 md:py-24">

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(#8FA39A 1px, transparent 1px), linear-gradient(90deg, #8FA39A 1px, transparent 1px)',
          backgroundSize: '55px 55px'
        }}
      />

      <div className="absolute top-20 left-[-120px] w-[350px] h-[350px] bg-[#B6FF3B]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[450px] right-[-100px] w-[400px] h-[400px] bg-[#3BE8FF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-[35%] w-[300px] h-[300px] bg-[#B6FF3B]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1250px] mx-auto">

        {/* Page Heading */}
        <section className="text-center mb-16">

          <span className="inline-flex items-center gap-3 text-[10px] sm:text-xs uppercase tracking-[3px] sm:tracking-[5px] text-[#B6FF3B] border border-[#B6FF3B]/30 bg-[#B6FF3B]/5 px-5 py-3 rounded-full font-['JetBrains_Mono',monospace]">
            <FaTerminal />
            Authentication / Login
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mt-7 font-['Syne',sans-serif]">
            Welcome <span className="text-[#B6FF3B]">Back.</span>
          </h1>

          <div className="w-20 h-[3px] bg-gradient-to-r from-[#B6FF3B] to-[#3BE8FF] mx-auto mt-7 rounded-full" />

          <p className="text-[#8FA39A] max-w-xl mx-auto mt-7 text-sm sm:text-base leading-8 font-['JetBrains_Mono',monospace]">
            Sign in to continue your journey and explore projects, ideas and creative work.
          </p>

        </section>

        {/* Main Grid */}
        <section className="grid lg:grid-cols-2 gap-7 items-start">

          {/* LEFT: REVIEWS */}
          <div className="relative bg-[#0E1214]/90 backdrop-blur-xl border border-[#2A3539] rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(182,255,59,0.03)]">

            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#B6FF3B] to-transparent" />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-xl bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 flex items-center justify-center text-[#B6FF3B]">
                  <FaQuoteLeft size={21} />
                </div>

                <div>
                  <p className="text-[10px] text-[#B6FF3B] uppercase tracking-[3px] font-['JetBrains_Mono',monospace]">
                    // Feedback
                  </p>

                  <h2 className="text-xl sm:text-2xl font-bold mt-1 font-['Syne',sans-serif]">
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
                className="flex items-center gap-2 text-xs font-bold px-4 py-3 rounded-lg bg-[#B6FF3B] text-[#07090A] hover:bg-[#d0ff80] hover:-translate-y-1 transition duration-300 font-['JetBrains_Mono',monospace]"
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
                className="bg-[#07090A] border border-[#B6FF3B]/20 rounded-xl p-5 space-y-4"
              >

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  <input
                    type="text"
                    placeholder="Your name"
                    maxLength={50}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full p-3 rounded-lg bg-[#0E1214] border border-[#2A3539] text-white placeholder-[#66766E] outline-none focus:border-[#B6FF3B] transition font-['JetBrains_Mono',monospace] text-sm"
                  />

                  <input
                    type="text"
                    placeholder="Your role"
                    maxLength={30}
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full p-3 rounded-lg bg-[#0E1214] border border-[#2A3539] text-white placeholder-[#66766E] outline-none focus:border-[#B6FF3B] transition font-['JetBrains_Mono',monospace] text-sm"
                  />

                </div>

                <textarea
                  rows="3"
                  placeholder="Write your review..."
                  maxLength={500}
                  value={form.text}
                  onChange={(e) => setForm({ ...form, text: e.target.value })}
                  className="w-full p-3 rounded-lg bg-[#0E1214] border border-[#2A3539] text-white placeholder-[#66766E] outline-none resize-none focus:border-[#B6FF3B] transition font-['JetBrains_Mono',monospace] text-sm"
                />

                {/* Rating */}
                <div className="flex items-center gap-3 flex-wrap">

                  <span className="text-xs text-[#8FA39A] font-['JetBrains_Mono',monospace]">
                    Your Rating:
                  </span>

                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setForm({ ...form, rating: star })}
                        className="hover:scale-125 transition"
                      >
                        <FaStar
                          size={18}
                          className={star <= form.rating ? 'text-[#FFC857]' : 'text-[#354039]'}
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
                  className="w-full bg-[#B6FF3B] text-[#07090A] py-3 rounded-lg font-bold text-sm hover:bg-[#d0ff80] transition font-['JetBrains_Mono',monospace]"
                >
                  Submit Review →
                </button>

              </form>
            </div>

            {/* Reviews List */}
            <div className="space-y-4 max-h-[440px] overflow-y-auto pr-2 custom-scrollbar">

              {reviews.length === 0 ? (
                <p className="text-center text-[#8FA39A] text-sm py-10 font-['JetBrains_Mono',monospace]">
                  No reviews yet. Be the first to share your experience!
                </p>
              ) : (
                reviews.map((review) => (
                  <div
                    key={review.id}
                    className="relative bg-[#07090A] border border-[#2A3539] rounded-xl p-5 hover:border-[#B6FF3B]/40 transition duration-300 group"
                  >

                    <button
                      type="button"
                      onClick={() => handleDeleteReview(review.id)}
                      aria-label="Delete review"
                      className="absolute top-4 right-4 text-[#66766E] hover:text-[#FF5C7A] transition"
                    >
                      <FaTrash size={13} />
                    </button>

                    <p className="text-sm text-[#C3CEC7] leading-7 italic pr-6 mb-6">
                      "{review.text}"
                    </p>

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-full bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 flex items-center justify-center font-bold text-[#B6FF3B] flex-shrink-0">
                        {review.name.charAt(0).toUpperCase()}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-white">
                          {review.name}
                        </h3>

                        <p className="text-xs text-[#8FA39A] mt-1">
                          {review.role}
                        </p>
                      </div>

                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FaStar
                            key={star}
                            size={11}
                            className={star <= review.rating ? 'text-[#FFC857]' : 'text-[#354039]'}
                          />
                        ))}
                      </div>

                    </div>

                  </div>
                ))
              )}

            </div>

            {/* Trust Information */}
            <div className="mt-8 pt-6 border-t border-[#2A3539] space-y-4">

              <div className="flex items-center gap-3 text-xs text-[#8FA39A] font-['JetBrains_Mono',monospace]">
                <FaShieldAlt className="text-[#B6FF3B]" />
                Secure and private experience
              </div>

              <div className="flex items-center gap-3 text-xs text-[#8FA39A] font-['JetBrains_Mono',monospace]">
                <FaCheckCircle className="text-[#3BE8FF]" />
                Your information deserves protection
              </div>

            </div>

          </div>

          {/* RIGHT: LOGIN */}
          <div className="relative bg-[#0E1214]/90 backdrop-blur-xl border border-[#2A3539] rounded-2xl p-6 sm:p-9 shadow-[0_0_50px_rgba(59,232,255,0.04)] overflow-hidden">

            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#3BE8FF] to-transparent" />

            <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#3BE8FF]/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10">

              {/* Login Heading */}
              <div className="text-center mb-10">

                <div className="w-16 h-16 mx-auto rounded-xl bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 flex items-center justify-center text-[#B6FF3B]">
                  <FaSignInAlt size={25} />
                </div>

                <p className="text-[10px] text-[#B6FF3B] uppercase tracking-[3px] mt-6 font-['JetBrains_Mono',monospace]">
                  // Authentication
                </p>

                <h2 className="text-3xl font-bold mt-3 font-['Syne',sans-serif]">
                  Sign <span className="text-[#B6FF3B]">In.</span>
                </h2>

                <p className="text-sm text-[#8FA39A] mt-3 font-['JetBrains_Mono',monospace]">
                  Enter your details to access your account.
                </p>

              </div>

              {/* Login Form */}
              <form className="space-y-6" onSubmit={handleLogin}>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-[#C3CEC7] mb-3 font-['JetBrains_Mono',monospace]">
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

                    <input
                      type="email"
                      required
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full p-4 pl-12 rounded-lg bg-[#07090A] border border-[#2A3539] text-white placeholder-[#66766E] outline-none focus:border-[#B6FF3B] focus:shadow-[0_0_15px_rgba(182,255,59,0.08)] transition duration-300 font-['JetBrains_Mono',monospace] text-sm"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-[#C3CEC7] mb-3 font-['JetBrains_Mono',monospace]">
                    Password
                  </label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]" />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="Enter your password"
                      className="w-full p-4 pl-12 pr-12 rounded-lg bg-[#07090A] border border-[#2A3539] text-white placeholder-[#66766E] outline-none focus:border-[#B6FF3B] focus:shadow-[0_0_15px_rgba(182,255,59,0.08)] transition duration-300 font-['JetBrains_Mono',monospace] text-sm"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8FA39A] hover:text-[#B6FF3B] transition"
                    >
                      {showPassword ? <FaEyeSlash size={17} /> : <FaEye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Remember + Forgot */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

                  <label className="flex items-center gap-2 text-[#8FA39A] cursor-pointer font-['JetBrains_Mono',monospace] text-xs">
                    <input type="checkbox" className="accent-[#B6FF3B] w-4 h-4" />
                    Remember me
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-[#3BE8FF] hover:text-[#B6FF3B] transition text-xs font-['JetBrains_Mono',monospace]"
                  >
                    Forgot Password?
                  </a>

                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#B6FF3B] text-[#07090A] py-4 rounded-lg font-bold hover:bg-[#d0ff80] hover:-translate-y-1 transition duration-300 font-['JetBrains_Mono',monospace]"
                >
                  Login
                  <FaSignInAlt />
                </button>

              </form>

              {/* Register */}
              <p className="text-center text-[#8FA39A] text-sm mt-8 font-['JetBrains_Mono',monospace]">
                Don't have an account?{' '}
                <Link
                  to="/registration"
                  className="text-[#B6FF3B] font-bold hover:text-[#3BE8FF] transition"
                >
                  Register Here
                </Link>
              </p>

              {/* Social Login */}
              <div className="mt-9">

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
                        <Icon size={20} />
                      </button>
                    )
                  })}
                </div>

              </div>

              {/* Footer */}
              <div className="mt-9 text-center">
                <p className="text-[10px] text-[#66766E] uppercase tracking-[3px] font-['JetBrains_Mono',monospace]">
                  Designed for a better experience
                </p>

                <div className="w-12 h-[2px] bg-gradient-to-r from-[#B6FF3B] to-[#3BE8FF] mx-auto mt-4 rounded-full" />
              </div>

            </div>
          </div>

        </section>
      </div>

      {/* Custom Scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #B6FF3B;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3BE8FF;
        }
      `}</style>

    </main>
  )
}

export default Login

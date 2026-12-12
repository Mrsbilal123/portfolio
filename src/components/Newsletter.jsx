import React, { useState } from 'react'
import {
  FaEnvelope,
  FaCheckCircle,
  FaBell,
  FaRocket,
  FaGift
} from 'react-icons/fa'

const Newslatter = () => {

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSuccess(true)
    setEmail('')

    setTimeout(() => setSuccess(false), 5000)
  }

  return (
    <section className='relative w-full bg-[#0a0612] text-white px-4 py-20 overflow-hidden'>

      {/* Background Effects */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-violet-600/15 blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/15 blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/[0.04] blur-[140px] rounded-full pointer-events-none'></div>

      {/* Grid pattern overlay */}
      <div
        className='absolute inset-0 opacity-[0.03] pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      ></div>


      <div className='relative max-w-[1240px] mx-auto'>

        <div className='relative overflow-hidden bg-gradient-to-br from-[#150d24] to-[#0d0818] 
          border border-violet-400/20 rounded-2xl p-8 md:p-12
          shadow-[0_0_60px_rgba(168,85,247,0.1)]'>

          {/* Inner decorative glows */}
          <div className='absolute -top-20 -right-20 w-64 h-64 bg-violet-500/15 rounded-full blur-3xl pointer-events-none'></div>
          <div className='absolute -bottom-20 -left-20 w-64 h-64 bg-fuchsia-500/15 rounded-full blur-3xl pointer-events-none'></div>

          <div className='relative grid lg:grid-cols-3 gap-10 items-center'>

            {/* Left Content */}

            <div className='lg:col-span-2'>

              <div className='flex items-center gap-3 mb-6'>

                <div className='relative'>
                  <div className='absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 blur-md opacity-60'></div>
                  <div className='relative w-11 h-11 flex items-center justify-center rounded-xl 
                    bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 text-white
                    shadow-[0_0_20px_rgba(168,85,247,0.5)]'>
                    <FaBell size={18} />
                  </div>
                </div>

                <span className='text-xs font-bold uppercase tracking-[4px] text-violet-300/60'>
                  Newsletter
                </span>

              </div>

              <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4'>
                Stay Connected.
                <span className='block mt-2 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent'>
                  Stay Updated.
                </span>
              </h1>

              <p className='text-violet-200/50 text-base md:text-lg leading-relaxed max-w-2xl'>
                Join my newsletter to stay updated with my latest projects,
                development journey, creative ideas, programming tips and
                useful tech resources. Get quality updates directly in
                your inbox.
              </p>

              {/* Perks */}

              <div className='flex flex-wrap gap-6 mt-8'>

                <div className='flex items-center gap-2 text-sm text-violet-200/60'>
                  <FaRocket className='text-violet-400' />
                  <span>Latest Projects</span>
                </div>

                <div className='flex items-center gap-2 text-sm text-violet-200/60'>
                  <FaGift className='text-fuchsia-400' />
                  <span>Free Resources</span>
                </div>

                <div className='flex items-center gap-2 text-sm text-violet-200/60'>
                  <FaCheckCircle className='text-cyan-400' />
                  <span>No Spam</span>
                </div>

              </div>

            </div>

            {/* Right Form */}

            <div className='w-full'>

              <div className='bg-[#0d0818]/80 backdrop-blur-xl border border-violet-400/20 rounded-xl p-6
                shadow-[0_0_30px_rgba(168,85,247,0.1)]'>

                <h2 className='text-xl font-semibold mb-2'>
                  Subscribe Now
                </h2>

                <p className='text-sm text-violet-300/50 mb-6'>
                  Get updates straight to your inbox.
                </p>

                <form onSubmit={handleSubmit} className='space-y-4'>

                  <div className='relative'>

                    <FaEnvelope className='absolute left-4 top-1/2 -translate-y-1/2 text-violet-400/60' />

                    <input
                      type='email'
                      placeholder='Enter your email'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className='w-full bg-[#0a0612] border border-violet-400/25 rounded-lg py-3 pl-11 pr-4 
                        text-white placeholder-violet-300/30 outline-none 
                        focus:border-violet-400/70 focus:shadow-[0_0_20px_rgba(168,85,247,0.25)]
                        transition-all duration-300'
                    />

                  </div>

                  {error && (
                    <p className='text-sm text-rose-400 flex items-center gap-2'>
                      <span className='w-1.5 h-1.5 rounded-full bg-rose-400'></span>
                      {error}
                    </p>
                  )}

                  {success && (
                    <div className='flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/30 
                      rounded-lg p-3 text-sm text-emerald-300
                      shadow-[0_0_20px_rgba(16,185,129,0.15)]'>
                      <FaCheckCircle />
                      <span>Subscribed successfully!</span>
                    </div>
                  )}

                  <button
                    type='submit'
                    className='group relative overflow-hidden w-full font-bold py-3 rounded-lg 
                      flex items-center justify-center gap-2 text-white
                      bg-gradient-to-r from-violet-600 to-fuchsia-600
                      hover:from-violet-500 hover:to-fuchsia-500
                      transition-all duration-300 active:scale-95
                      shadow-[0_0_25px_rgba(168,85,247,0.4)]
                      hover:shadow-[0_0_40px_rgba(168,85,247,0.6)]
                      border border-violet-400/30'
                  >
                    <span className='relative z-10 flex items-center gap-2'>
                      <FaBell size={14} />
                      Subscribe Now
                    </span>

                    {/* Shine sweep */}
                    <span className='absolute inset-0 -translate-x-full 
                      bg-gradient-to-r from-transparent via-white/25 to-transparent 
                      group-hover:translate-x-full transition-transform duration-700'></span>

                  </button>

                  <p className='text-center text-xs text-violet-300/40'>
                    No spam. Unsubscribe anytime.
                  </p>

                </form>

              </div>

            </div>

          </div>

          {/* Bottom Label */}

          <div className='relative flex justify-between items-center border-t border-violet-400/15 mt-10 pt-6'>

            <p className='text-xs text-violet-300/40 tracking-widest uppercase'>
              Username Newsletter
            </p>

            <p className='text-xs text-violet-300/40'>
              Stay Creative. Keep Building.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Newslatter
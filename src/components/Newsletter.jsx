import React, { useState } from 'react'
import {
  FaEnvelope,
  FaCheckCircle,
  FaBell,
  FaRocket,
  FaGift
} from 'react-icons/fa'

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"
const display = "font-['Syne',sans-serif]"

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
    <section className='relative w-full bg-[#07090A] text-[#E9F1EC] px-4 md:px-8 py-20 overflow-hidden'>

      {/* Background Effects */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-[#B6FF3B]/[0.08] blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-[#3BE8FF]/[0.08] blur-[130px] rounded-full pointer-events-none'></div>

      {/* Grid pattern overlay */}
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, #000 20%, transparent 70%)',
          maskImage: 'radial-gradient(ellipse at 50% 50%, #000 20%, transparent 70%)'
        }}
      ></div>


      <div className='relative max-w-[1240px] mx-auto'>

        <div className='relative overflow-hidden bg-[#0E1214] border border-[#1D2528] rounded-3xl p-8 md:p-12'>

          {/* Inner decorative glows */}
          <div className='absolute -top-24 -right-20 w-72 h-72 bg-[#B6FF3B]/[0.12] rounded-full blur-3xl pointer-events-none'></div>
          <div className='absolute -bottom-24 -left-20 w-72 h-72 bg-[#3BE8FF]/[0.10] rounded-full blur-3xl pointer-events-none'></div>

          <div className='relative grid lg:grid-cols-3 gap-10 items-center'>

            {/* Left Content */}

            <div className='lg:col-span-2'>

              <div className='flex items-center gap-3 mb-6'>

                <div className='w-11 h-11 flex items-center justify-center rounded-xl bg-[#B6FF3B] text-[#07090A]'>
                  <FaBell size={18} />
                </div>

                <span className={`text-sm font-bold text-[#B6FF3B] ${mono}`}>
                  04 / newsletter
                </span>

              </div>

              <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.05] mb-4 ${display}`}>
                Stay Connected.
                <span className='block mt-2 text-[#B6FF3B]'>
                  Stay Updated.
                </span>
              </h2>

              <p className='text-[#9DB0A7] text-base md:text-lg leading-relaxed max-w-2xl'>
                Join my newsletter to stay updated with my latest projects,
                development journey, creative ideas, programming tips and
                useful tech resources. Get quality updates directly in
                your inbox.
              </p>

              {/* Perks */}

              <div className={`flex flex-wrap gap-3 mt-8 ${mono}`}>

                <div className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2A3539] text-sm text-[#E9F1EC]/80'>
                  <FaRocket className='text-[#B6FF3B]' />
                  <span>Latest Projects</span>
                </div>

                <div className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2A3539] text-sm text-[#E9F1EC]/80'>
                  <FaGift className='text-[#3BE8FF]' />
                  <span>Free Resources</span>
                </div>

                <div className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2A3539] text-sm text-[#E9F1EC]/80'>
                  <FaCheckCircle className='text-[#FF5C7A]' />
                  <span>No Spam</span>
                </div>

              </div>

            </div>

            {/* Right Form: terminal window */}

            <div className='w-full'>

              <div className='bg-[#0B0F11] border border-[#1D2528] rounded-2xl overflow-hidden'>

                {/* Window bar */}
                <div className='flex items-center gap-2 px-5 py-3.5 border-b border-[#1D2528] bg-[#0E1214]'>
                  <span className='w-3 h-3 rounded-full bg-[#FF5C7A]'></span>
                  <span className='w-3 h-3 rounded-full bg-[#FFC857]'></span>
                  <span className='w-3 h-3 rounded-full bg-[#B6FF3B]'></span>
                  <span className={`ml-3 text-xs text-[#8FA39A] ${mono}`}>subscribe.sh</span>
                </div>

                <div className='p-6'>

                  <h3 className={`text-2xl font-extrabold tracking-[-0.03em] mb-2 ${display}`}>
                    Subscribe Now
                  </h3>

                  <p className='text-sm text-[#9DB0A7] mb-6'>
                    Get updates straight to your inbox.
                  </p>

                  <form onSubmit={handleSubmit} className='space-y-4' noValidate>

                    <div className='relative'>

                      <label htmlFor='newsletter-email' className='sr-only'>
                        Email address
                      </label>

                      <FaEnvelope aria-hidden='true' className='absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF3B]' />

                      <input
                        id='newsletter-email'
                        type='email'
                        placeholder='Enter your email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={error ? 'true' : 'false'}
                        aria-describedby={error ? 'newsletter-error' : undefined}
                        className={`w-full bg-[#07090A] border border-[#2A3539] rounded-lg py-3 pl-11 pr-4
                          text-[#E9F1EC] placeholder-[#8FA39A] outline-none text-sm
                          focus:border-[#B6FF3B]/70 focus:shadow-[0_0_20px_rgba(182,255,59,0.18)]
                          transition-all duration-300 ${mono}`}
                      />

                    </div>

                    {error && (
                      <p id='newsletter-error' role='alert' className='text-sm text-[#FF5C7A] flex items-center gap-2'>
                        <span className='w-1.5 h-1.5 rounded-full bg-[#FF5C7A]'></span>
                        {error}
                      </p>
                    )}

                    {success && (
                      <div role='status' className='flex items-center gap-2 bg-[#B6FF3B]/10 border border-[#B6FF3B]/30
                        rounded-lg p-3 text-sm text-[#B6FF3B]'>
                        <FaCheckCircle />
                        <span>Subscribed successfully!</span>
                      </div>
                    )}

                    <button
                      type='submit'
                      className={`group relative overflow-hidden w-full font-bold min-h-[52px] py-3 rounded-lg
                        flex items-center justify-center gap-2 text-[#07090A]
                        bg-[#B6FF3B]
                        transition-all duration-300 active:scale-95
                        hover:shadow-[0_0_35px_rgba(182,255,59,0.45)] ${mono}`}
                    >
                      <span className='relative z-10 flex items-center gap-2'>
                        <FaBell size={14} />
                        subscribe()
                      </span>

                      {/* Shine sweep */}
                      <span aria-hidden='true' className='absolute inset-0 -translate-x-full
                        bg-gradient-to-r from-transparent via-white/40 to-transparent
                        group-hover:translate-x-full transition-transform duration-700'></span>

                    </button>

                    <p className={`text-center text-xs text-[#8FA39A] ${mono}`}>
                      {'// no spam. unsubscribe anytime.'}
                    </p>

                  </form>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom Label */}

          <div className='relative flex flex-wrap gap-2 justify-between items-center border-t border-[#1D2528] mt-10 pt-6'>

            <p className={`text-xs text-[#8FA39A] tracking-[3px] uppercase ${mono}`}>
              MD.Bilal Newsletter
            </p>

            <p className={`text-xs text-[#8FA39A] ${mono}`}>
              Stay Creative. Keep Building.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Newslatter

import React, { useState } from 'react'
import Navbar from '../components/Navbar'

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPaperPlane,
  FaCheckCircle,
  FaClock,
  FaGlobe,
  FaHandshake,
  FaLightbulb,
  FaRocket,
  FaComments,
  FaArrowRight
} from 'react-icons/fa'

const Contact = () => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError('Please fill in all required fields.')
      setSuccess(false)
      return
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError('Please enter a valid email address.')
      setSuccess(false)
      return
    }

    setError('')
    setSuccess(true)

    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    })

    setTimeout(() => setSuccess(false), 5000)
  }

  const stats = [
    {
      icon: FaClock,
      value: '< 24 hrs',
      label: 'Response Time'
    },
    {
      icon: FaGlobe,
      value: 'Worldwide',
      label: 'Availability'
    },
    {
      icon: FaHandshake,
      value: '1+',
      label: 'Projects'
    },
    {
      icon: FaComments,
      value: 'EN / UR / PA',
      label: 'Languages'
    }
  ]

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email Address',
      value: 'your-email@example.com',
      href: 'mailto:your-email@example.com'
    },
    {
      icon: FaPhoneAlt,
      title: 'Phone Number',
      value: '+92 XXX XXXXXXX',
      href: 'tel:+92XXXXXXXXXX'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: 'Pakistan',
      href: null
    }
  ]

  const socials = [
    { icon: FaGithub, label: 'GitHub', href: '#' },
    { icon: FaLinkedin, label: 'LinkedIn', href: '#' },
    { icon: FaTwitter, label: 'Twitter', href: '#' }
  ]

  const benefits = [
    'Clean and maintainable code',
    'Modern and responsive designs',
    'Clear communication',
    'Focus on quality and details'
  ]

  const inputStyle =
    'w-full bg-[#110a1d] border border-violet-400/15 rounded-xl px-4 py-3.5 text-white placeholder-violet-200/30 outline-none transition-all duration-300 focus:border-violet-400/60 focus:bg-[#180d29] focus:shadow-[0_0_20px_rgba(139,92,246,0.12)]'

  return (

    <>

      <Navbar />

      <main className='relative w-full min-h-screen bg-[#0a0612] text-white px-4 py-16 md:py-20 overflow-hidden'>

        {/* Background Effects */}

        <div className='absolute top-20 left-0 w-96 h-96 bg-violet-600/15 blur-[130px] rounded-full pointer-events-none'></div>

        <div className='absolute top-[35%] right-0 w-96 h-96 bg-fuchsia-600/15 blur-[130px] rounded-full pointer-events-none'></div>

        <div className='absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500/[0.06] blur-[140px] rounded-full pointer-events-none'></div>

        {/* Grid Pattern */}

        <div
          className='absolute inset-0 opacity-[0.025] pointer-events-none'
          style={{
            backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        ></div>

        <div className='relative max-w-[1240px] mx-auto'>

          {/* Heading */}

          <div className='text-center max-w-3xl mx-auto'>

            <p className='text-xs uppercase tracking-[5px] text-violet-300/50 font-bold mb-6'>
              Contact / Get In Touch
            </p>

            <h1 className='text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight'>

              Let's Start a

              <span className='block mt-2 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent'>
                Conversation.
              </span>

            </h1>

            <div className='w-20 h-[3px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-7 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.6)]'></div>

            <p className='text-violet-200/50 mt-7 leading-8 max-w-2xl mx-auto'>
              Have an idea, a project, or an opportunity?
              I'd love to hear about it. Let's connect and
              create something meaningful together.
            </p>

          </div>


          {/* Stats */}

          <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14'>

            {stats.map((stat, i) => {

              const Icon = stat.icon

              return (

                <div
                  key={i}
                  className='group relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#10091b] border border-violet-400/15 rounded-2xl p-5 text-center hover:border-violet-400/50 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300'
                >

                  <div className='absolute top-0 right-0 w-20 h-20 bg-violet-500/10 blur-2xl rounded-full'></div>

                  <Icon className='relative mx-auto text-violet-300 text-xl mb-4 group-hover:text-fuchsia-300 transition-colors duration-300' />

                  <h3 className='text-lg font-bold text-white'>
                    {stat.value}
                  </h3>

                  <p className='text-[10px] text-violet-300/40 uppercase tracking-[2px] mt-2'>
                    {stat.label}
                  </p>

                </div>

              )

            })}

          </div>


          {/* Main Contact Layout */}

          <div className='grid lg:grid-cols-5 gap-8 mt-16'>


            {/* Left Side */}

            <div className='lg:col-span-2 space-y-6'>


              {/* Contact Information */}

              <div className='relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(139,92,246,0.06)]'>

                <div className='absolute top-0 right-0 w-40 h-40 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none'></div>

                <p className='relative text-xs uppercase tracking-[4px] text-violet-300/50 mb-3'>
                  Contact Details
                </p>

                <h2 className='relative text-2xl font-bold mb-8'>
                  Let's Connect.
                </h2>


                <div className='relative space-y-4'>

                  {contactInfo.map((item, i) => {

                    const Icon = item.icon
                    const Wrapper = item.href ? 'a' : 'div'

                    return (

                      <Wrapper
                        key={i}
                        {...(item.href ? { href: item.href } : {})}
                        className='flex items-center gap-4 p-4 bg-[#0c0715]/80 border border-violet-400/10 rounded-xl hover:border-violet-400/40 hover:bg-violet-500/[0.06] transition-all duration-300 group'
                      >

                        <div className='w-11 h-11 flex items-center justify-center bg-violet-500/10 border border-violet-400/20 rounded-lg text-violet-300 group-hover:bg-gradient-to-br group-hover:from-violet-500 group-hover:to-fuchsia-500 group-hover:text-white transition-all duration-300 flex-shrink-0'>

                          <Icon size={17} />

                        </div>

                        <div className='min-w-0'>

                          <p className='text-xs text-violet-300/40 mb-1'>
                            {item.title}
                          </p>

                          <p className='text-sm text-violet-100 font-medium break-all'>
                            {item.value}
                          </p>

                        </div>

                      </Wrapper>

                    )

                  })}

                </div>


                {/* Social Media */}

                <div className='relative mt-8 pt-7 border-t border-violet-400/15'>

                  <p className='text-xs uppercase tracking-[3px] text-violet-300/50 mb-5'>
                    Find Me Online
                  </p>

                  <div className='flex gap-3'>

                    {socials.map((social, i) => {

                      const Icon = social.icon

                      return (

                        <a
                          key={i}
                          href={social.href}
                          aria-label={social.label}
                          target='_blank'
                          rel='noreferrer'
                          className='w-11 h-11 flex items-center justify-center rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-300 hover:text-white hover:bg-gradient-to-br hover:from-violet-600 hover:to-fuchsia-600 hover:border-violet-400/50 hover:-translate-y-1 transition-all duration-300'
                        >

                          <Icon size={18} />

                        </a>

                      )

                    })}

                  </div>

                </div>

              </div>


              {/* Why Work With Me */}

              <div className='relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-6 md:p-8'>

                <div className='flex items-center gap-3 mb-6'>

                  <div className='w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'>

                    <FaLightbulb size={17} />

                  </div>

                  <h3 className='font-bold text-lg'>
                    Why Work With Me?
                  </h3>

                </div>

                <div className='space-y-4'>

                  {benefits.map((benefit, i) => (

                    <div
                      key={i}
                      className='flex items-center gap-3 text-sm text-violet-200/60'
                    >

                      <FaCheckCircle className='text-fuchsia-400 flex-shrink-0' size={14} />

                      {benefit}

                    </div>

                  ))}

                </div>

              </div>

            </div>



            {/* Right Side - Form */}

            <div className='lg:col-span-3'>

              <div className='relative h-full overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-6 sm:p-8 md:p-10 shadow-[0_0_40px_rgba(139,92,246,0.07)]'>

                <div className='absolute top-0 right-0 w-60 h-60 bg-fuchsia-500/10 blur-[100px] rounded-full pointer-events-none'></div>


                {/* Form Heading */}

                <div className='relative flex items-center justify-between gap-4 mb-8'>

                  <div>

                    <p className='text-xs uppercase tracking-[4px] text-violet-300/50 mb-3'>
                      Send A Message
                    </p>

                    <h2 className='text-2xl md:text-3xl font-bold'>
                      Tell Me About Your Project.
                    </h2>

                  </div>

                  <div className='hidden sm:flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-[0_0_25px_rgba(168,85,247,0.35)]'>

                    <FaPaperPlane size={19} />

                  </div>

                </div>


                {/* Contact Form */}

                <form onSubmit={handleSubmit} className='relative space-y-6'>


                  {/* Name and Email */}

                  <div className='grid sm:grid-cols-2 gap-5'>

                    <div>

                      <label className='block text-sm text-violet-100/80 mb-3'>
                        Your Name *
                      </label>

                      <input
                        type='text'
                        placeholder='Enter your name'
                        maxLength={60}
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className={inputStyle}
                      />

                    </div>


                    <div>

                      <label className='block text-sm text-violet-100/80 mb-3'>
                        Your Email *
                      </label>

                      <input
                        type='email'
                        placeholder='Enter your email'
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className={inputStyle}
                      />

                    </div>

                  </div>


                  {/* Subject */}

                  <div>

                    <label className='block text-sm text-violet-100/80 mb-3'>
                      Subject
                    </label>

                    <input
                      type='text'
                      placeholder='What is this about?'
                      maxLength={100}
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      className={inputStyle}
                    />

                  </div>


                  {/* Message */}

                  <div>

                    <div className='flex items-center justify-between mb-3'>

                      <label className='text-sm text-violet-100/80'>
                        Your Message *
                      </label>

                      <span className='text-xs text-violet-300/40'>
                        {form.message.length}/800
                      </span>

                    </div>

                    <textarea
                      rows='6'
                      maxLength={800}
                      placeholder='Tell me about your idea or project...'
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className={`${inputStyle} resize-none`}
                    ></textarea>

                  </div>


                  {/* Error */}

                  {error && (

                    <p className='text-sm text-red-400 bg-red-500/10 border border-red-400/20 rounded-lg p-3'>
                      {error}
                    </p>

                  )}


                  {/* Success */}

                  {success && (

                    <div className='flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-400/20 rounded-xl text-green-400 text-sm'>

                      <FaCheckCircle />

                      Form validated successfully! Connect a backend to receive messages.

                    </div>

                  )}


                  {/* Submit Button */}

                  <button
                    type='submit'
                    className='group relative overflow-hidden w-full flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold py-4 rounded-xl border border-violet-400/30 shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] hover:-translate-y-1 transition-all duration-300 active:scale-[0.98]'
                  >

                    <span className='relative z-10 flex items-center gap-3'>

                      Send Message

                      <FaArrowRight className='group-hover:translate-x-2 transition-transform duration-300' />

                    </span>

                    <span className='absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700'></span>

                  </button>


                  <p className='text-center text-xs text-violet-300/30'>
                    Your information will be handled with care.
                  </p>

                </form>

              </div>

            </div>

          </div>



          {/* Bottom CTA */}

          <div className='relative overflow-hidden mt-16 bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-8 md:p-12 text-center shadow-[0_0_40px_rgba(139,92,246,0.08)]'>

            <div className='absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-violet-500/15 blur-[90px] rounded-full pointer-events-none'></div>

            <div className='relative'>

              <div className='w-14 h-14 flex items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white rounded-2xl mx-auto mb-6 shadow-[0_0_25px_rgba(168,85,247,0.35)]'>

                <FaRocket size={22} />

              </div>

              <p className='text-xs uppercase tracking-[4px] text-violet-300/50 mb-4'>
                Have Something In Mind?
              </p>

              <h2 className='text-2xl md:text-4xl font-bold'>

                Let's Make It

                <span className='bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent'>
                  {' '}Happen.
                </span>

              </h2>

              <p className='text-violet-200/50 max-w-xl mx-auto mt-4 leading-7'>
                Whether you have a business idea, a website project,
                or simply want to connect, feel free to reach out.
              </p>

              <div className='flex flex-col sm:flex-row justify-center gap-4 mt-8'>

                <a
                  href='mailto:your-email@example.com'
                  className='flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-7 py-3.5 rounded-xl font-bold border border-violet-400/30 shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300'
                >

                  <FaEnvelope size={15} />

                  Email Me

                </a>

                <a
                  href='tel:+92XXXXXXXXXX'
                  className='flex items-center justify-center gap-3 border border-violet-400/30 text-violet-100 px-7 py-3.5 rounded-xl font-bold bg-violet-500/[0.05] hover:bg-violet-500/15 hover:border-violet-400/60 transition-all duration-300'
                >

                  <FaPhoneAlt size={15} />

                  Call Me

                </a>

              </div>

            </div>

          </div>


        </div>

      </main>

    </>

  )

}

export default Contact

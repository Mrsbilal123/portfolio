import React, { useState } from 'react'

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

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"
const display = "font-['Syne',sans-serif]"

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

  // Accent classes are written in full so Tailwind can see them
  const stats = [
    {
      icon: FaClock,
      value: '24 hrs',
      label: 'Response Time',
      color: 'text-[#B6FF3B]',
      hover: 'hover:border-[#B6FF3B]/50'
    },
    {
      icon: FaGlobe,
      value: 'Worldwide',
      label: 'Availability',
      color: 'text-[#3BE8FF]',
      hover: 'hover:border-[#3BE8FF]/50'
    },
    {
      icon: FaHandshake,
      value: '1+',
      label: 'Projects',
      color: 'text-[#FF5C7A]',
      hover: 'hover:border-[#FF5C7A]/50'
    },
    {
      icon: FaComments,
      value: 'EN / UR / PA',
      label: 'Languages',
      color: 'text-[#B6FF3B]',
      hover: 'hover:border-[#B6FF3B]/50'
    }
  ]

  // EDIT: put your real email and phone number here
  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email Address',
      value: 'your-email@example.com',
      href: 'mailto:your-email@example.com',
      color: 'text-[#B6FF3B]',
      bg: 'bg-[#B6FF3B]/10',
      border: 'border-[#B6FF3B]/30',
      hover: 'hover:border-[#B6FF3B]/50'
    },
    {
      icon: FaPhoneAlt,
      title: 'Phone Number',
      value: '+92 XXX XXXXXXX',
      href: 'tel:+92XXXXXXXXXX',
      color: 'text-[#3BE8FF]',
      bg: 'bg-[#3BE8FF]/10',
      border: 'border-[#3BE8FF]/30',
      hover: 'hover:border-[#3BE8FF]/50'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: 'Pakistan',
      href: null,
      color: 'text-[#FF5C7A]',
      bg: 'bg-[#FF5C7A]/10',
      border: 'border-[#FF5C7A]/30',
      hover: 'hover:border-[#FF5C7A]/50'
    }
  ]

  const socials = [
    { icon: FaGithub, label: 'GitHub', href: '#', color: 'text-[#B6FF3B]', hover: 'hover:border-[#B6FF3B]/60' },
    { icon: FaLinkedin, label: 'LinkedIn', href: '#', color: 'text-[#3BE8FF]', hover: 'hover:border-[#3BE8FF]/60' },
    { icon: FaTwitter, label: 'Twitter', href: '#', color: 'text-[#FF5C7A]', hover: 'hover:border-[#FF5C7A]/60' }
  ]

  const benefits = [
    'Clean and maintainable code',
    'Modern and responsive designs',
    'Clear communication',
    'Focus on quality and details'
  ]

  const inputStyle =
    'w-full bg-[#07090A] border border-[#2A3539] rounded-xl px-4 py-3.5 text-sm text-[#E9F1EC] placeholder-[#8FA39A] outline-none transition-all duration-300 focus:border-[#B6FF3B]/70 focus:shadow-[0_0_20px_rgba(182,255,59,0.15)]'

  const labelStyle = `block text-sm text-[#E9F1EC]/85 ${mono}`

  return (

    <>

      <main className='relative w-full min-h-screen bg-[#07090A] text-[#E9F1EC] px-4 md:px-8 py-16 md:py-20 overflow-hidden'>

        {/* Background Effects */}

        <div className='absolute top-20 -left-20 w-96 h-96 bg-[#B6FF3B]/[0.09] blur-[130px] rounded-full pointer-events-none'></div>

        <div className='absolute top-[35%] -right-20 w-96 h-96 bg-[#3BE8FF]/[0.09] blur-[130px] rounded-full pointer-events-none'></div>

        {/* Grid Pattern */}

        <div
          aria-hidden='true'
          className='absolute inset-0 pointer-events-none'
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 15%, #000 20%, transparent 70%)',
            maskImage: 'radial-gradient(ellipse at 50% 15%, #000 20%, transparent 70%)'
          }}
        ></div>

        <div className='relative max-w-[1240px] mx-auto'>

          {/* Heading */}

          <div className='max-w-3xl mx-auto md:mx-0 text-center md:text-left'>

            <p className={`text-sm text-[#B6FF3B] font-bold mb-6 ${mono}`}>
              contact / get_in_touch
            </p>

            <h1 className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] ${display}`}>

              Let's Start a

              <span className='block mt-2 text-[#B6FF3B]'>
                Conversation.
              </span>

            </h1>

            <p className='text-[#9DB0A7] mt-7 leading-8 max-w-2xl mx-auto md:mx-0'>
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
                  className={`group relative overflow-hidden bg-[#0E1214] border border-[#1D2528] rounded-2xl p-5 text-center ${stat.hover} hover:-translate-y-2 transition-all duration-300`}
                >

                  <Icon aria-hidden='true' className={`mx-auto ${stat.color} text-xl mb-4 group-hover:scale-110 transition-transform duration-300`} />

                  <p className={`text-lg font-bold text-[#E9F1EC] ${mono}`}>
                    {stat.value}
                  </p>

                  <p className={`text-[11px] text-[#8FA39A] uppercase tracking-[2px] mt-2 ${mono}`}>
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

              <div className='relative overflow-hidden bg-[#0E1214] border border-[#1D2528] rounded-3xl p-6 md:p-8'>

                <div className='absolute -top-10 -right-10 w-48 h-48 bg-[#B6FF3B]/[0.10] blur-[80px] rounded-full pointer-events-none'></div>

                <p className={`relative text-xs text-[#8FA39A] mb-3 ${mono}`}>
                  {'// contact_details'}
                </p>

                <h2 className={`relative text-3xl font-extrabold tracking-[-0.03em] mb-8 ${display}`}>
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
                        className={`flex items-center gap-4 p-4 bg-[#0B0F11] border border-[#1D2528] rounded-xl ${item.hover} transition-all duration-300 group`}
                      >

                        <div className={`w-11 h-11 flex items-center justify-center ${item.bg} border ${item.border} rounded-lg ${item.color} group-hover:scale-110 transition-all duration-300 flex-shrink-0`}>

                          <Icon size={17} />

                        </div>

                        <div className='min-w-0'>

                          <p className={`text-xs text-[#8FA39A] mb-1 ${mono}`}>
                            {item.title}
                          </p>

                          <p className='text-sm text-[#E9F1EC] font-medium break-all'>
                            {item.value}
                          </p>

                        </div>

                      </Wrapper>

                    )

                  })}

                </div>


                {/* Social Media */}

                <div className='relative mt-8 pt-7 border-t border-[#1D2528]'>

                  <p className={`text-xs text-[#8FA39A] mb-5 ${mono}`}>
                    {'// find_me_online'}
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
                          className={`w-11 h-11 flex items-center justify-center rounded-xl bg-[#0B0F11] border border-[#2A3539] ${social.color} ${social.hover} hover:text-white hover:-translate-y-1 transition-all duration-300`}
                        >

                          <Icon size={18} />

                        </a>

                      )

                    })}

                  </div>

                </div>

              </div>


              {/* Why Work With Me */}

              <div className='relative overflow-hidden bg-[#0E1214] border border-[#1D2528] rounded-3xl p-6 md:p-8'>

                <div className='flex items-center gap-3 mb-6'>

                  <div className='w-10 h-10 flex items-center justify-center rounded-lg bg-[#B6FF3B] text-[#07090A]'>

                    <FaLightbulb size={17} />

                  </div>

                  <h3 className={`font-extrabold text-xl tracking-[-0.02em] ${display}`}>
                    Why Work With Me?
                  </h3>

                </div>

                <div className='space-y-4'>

                  {benefits.map((benefit, i) => (

                    <div
                      key={i}
                      className='flex items-center gap-3 text-sm text-[#9DB0A7]'
                    >

                      <FaCheckCircle aria-hidden='true' className='text-[#B6FF3B] flex-shrink-0' size={14} />

                      {benefit}

                    </div>

                  ))}

                </div>

              </div>

            </div>



            {/* Right Side - Form */}

            <div className='lg:col-span-3'>

              <div className='relative h-full overflow-hidden bg-[#0E1214] border border-[#1D2528] rounded-3xl'>

                <div className='absolute -top-10 right-0 w-60 h-60 bg-[#3BE8FF]/[0.08] blur-[100px] rounded-full pointer-events-none'></div>

                {/* Window bar */}
                <div className='relative flex items-center gap-2 px-6 py-4 border-b border-[#1D2528] bg-[#0B0F11]'>
                  <span className='w-3 h-3 rounded-full bg-[#FF5C7A]'></span>
                  <span className='w-3 h-3 rounded-full bg-[#FFC857]'></span>
                  <span className='w-3 h-3 rounded-full bg-[#B6FF3B]'></span>
                  <span className={`ml-3 text-xs text-[#8FA39A] ${mono}`}>new_message.js</span>
                </div>

                <div className='relative p-6 sm:p-8 md:p-10'>

                  {/* Form Heading */}

                  <div className='flex items-center justify-between gap-4 mb-8'>

                    <div>

                      <p className={`text-xs text-[#8FA39A] mb-3 ${mono}`}>
                        {'// send_a_message'}
                      </p>

                      <h2 className={`text-2xl md:text-3xl font-extrabold tracking-[-0.03em] ${display}`}>
                        Tell Me About Your Project.
                      </h2>

                    </div>

                    <div className='hidden sm:flex w-12 h-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#B6FF3B] text-[#07090A]'>

                      <FaPaperPlane size={19} />

                    </div>

                  </div>


                  {/* Contact Form */}

                  <form onSubmit={handleSubmit} className='space-y-6' noValidate>


                    {/* Name and Email */}

                    <div className='grid sm:grid-cols-2 gap-5'>

                      <div>

                        <label htmlFor='contact-name' className={`${labelStyle} mb-3`}>
                          Your Name *
                        </label>

                        <input
                          id='contact-name'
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

                        <label htmlFor='contact-email' className={`${labelStyle} mb-3`}>
                          Your Email *
                        </label>

                        <input
                          id='contact-email'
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

                      <label htmlFor='contact-subject' className={`${labelStyle} mb-3`}>
                        Subject
                      </label>

                      <input
                        id='contact-subject'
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

                        <label htmlFor='contact-message' className={labelStyle}>
                          Your Message *
                        </label>

                        <span className={`text-xs text-[#8FA39A] ${mono}`}>
                          {form.message.length}/800
                        </span>

                      </div>

                      <textarea
                        id='contact-message'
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

                      <p role='alert' className='text-sm text-[#FF5C7A] bg-[#FF5C7A]/10 border border-[#FF5C7A]/30 rounded-lg p-3'>
                        {error}
                      </p>

                    )}


                    {/* Success */}

                    {success && (

                      <div role='status' className='flex items-center gap-3 p-4 bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 rounded-xl text-[#B6FF3B] text-sm'>

                        <FaCheckCircle className='flex-shrink-0' />

                        Form validated successfully! Connect a backend to receive messages.

                      </div>

                    )}


                    {/* Submit Button */}

                    <button
                      type='submit'
                      className={`group relative overflow-hidden w-full flex items-center justify-center gap-3 bg-[#B6FF3B] text-[#07090A] font-bold min-h-[56px] py-4 rounded-xl hover:shadow-[0_0_35px_rgba(182,255,59,0.45)] hover:-translate-y-1 transition-all duration-300 active:scale-[0.98] ${mono}`}
                    >

                      <span className='relative z-10 flex items-center gap-3'>

                        send_message()

                        <FaArrowRight className='group-hover:translate-x-2 transition-transform duration-300' />

                      </span>

                      <span aria-hidden='true' className='absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:translate-x-full transition-transform duration-700'></span>

                    </button>


                    <p className={`text-center text-xs text-[#8FA39A] ${mono}`}>
                      {'// your information will be handled with care.'}
                    </p>

                  </form>

                </div>

              </div>

            </div>

          </div>



          {/* Bottom CTA */}

          <div className='relative overflow-hidden mt-16 bg-[#0E1214] border border-[#1D2528] rounded-3xl p-8 md:p-14 text-center'>

            <div className='absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-60 bg-[#B6FF3B]/[0.14] blur-[90px] rounded-full pointer-events-none'></div>

            <div className='relative'>

              <div className='w-14 h-14 flex items-center justify-center bg-[#B6FF3B] text-[#07090A] rounded-2xl mx-auto mb-6'>

                <FaRocket size={22} />

              </div>

              <p className={`text-xs text-[#8FA39A] mb-4 ${mono}`}>
                {'// have something in mind?'}
              </p>

              <h2 className={`text-3xl md:text-5xl font-extrabold tracking-[-0.035em] ${display}`}>

                Let's Make It

                <span className='text-[#B6FF3B]'>
                  {' '}Happen.
                </span>

              </h2>

              <p className='text-[#9DB0A7] max-w-xl mx-auto mt-4 leading-7'>
                Whether you have a business idea, a website project,
                or simply want to connect, feel free to reach out.
              </p>

              <div className='flex flex-col sm:flex-row justify-center gap-4 mt-8'>

                <a
                  href='mailto:your-email@example.com'
                  className={`flex items-center justify-center gap-3 bg-[#B6FF3B] text-[#07090A] min-h-[52px] px-7 py-3.5 rounded-xl font-bold hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(182,255,59,0.4)] transition-all duration-300 ${mono}`}
                >

                  <FaEnvelope size={15} />

                  email_me()

                </a>

                <a
                  href='tel:+92XXXXXXXXXX'
                  className={`flex items-center justify-center gap-3 border border-[#2A3539] text-[#E9F1EC] min-h-[52px] px-7 py-3.5 rounded-xl font-bold bg-white/[0.03] hover:border-[#B6FF3B]/60 transition-all duration-300 ${mono}`}
                >

                  <FaPhoneAlt size={15} />

                  call_me()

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
import React from 'react'
import { NavLink } from 'react-router-dom'

import {
  FaCode,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaHeart,
  FaArrowUp,
  FaReact
} from 'react-icons/fa'

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, label: 'GitHub', href: '#', color: 'text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-400/30', hoverBg: 'hover:bg-violet-500/20', hoverBorder: 'hover:border-violet-400/60' },
    { icon: FaLinkedin, label: 'LinkedIn', href: '#', color: 'text-fuchsia-300', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-400/30', hoverBg: 'hover:bg-fuchsia-500/20', hoverBorder: 'hover:border-fuchsia-400/60' },
    { icon: FaTwitter, label: 'Twitter', href: '#', color: 'text-cyan-300', bg: 'bg-cyan-500/10', border: 'border-cyan-400/30', hoverBg: 'hover:bg-cyan-500/20', hoverBorder: 'hover:border-cyan-400/60' },
  ]

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/registration', label: 'Registration' },
    { to: '/login', label: 'Login' },
  ]

  const services = [
    'MERN Stack Development',
    'Frontend Development',
    'Graphic Designing',
    'AI / Machine Learning',
    'C++ Programming',
  ]

  const contactInfo = [
    {
      icon: FaEnvelope,
      text: 'your-email@example.com',
      href: 'mailto:your-email@example.com',
      color: 'text-violet-300',
      bg: 'bg-violet-500/10',
      border: 'border-violet-400/30',
    },
    {
      icon: FaPhoneAlt,
      text: '+92 XXX XXXXXXX',
      href: 'tel:+92XXXXXXXXXX',
      color: 'text-fuchsia-300',
      bg: 'bg-fuchsia-500/10',
      border: 'border-fuchsia-400/30',
    },
    {
      icon: FaMapMarkerAlt,
      text: 'Pakistan',
      href: null,
      color: 'text-cyan-300',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-400/30',
    },
  ]

  return (

    <footer className='relative w-full bg-[#0a0612] text-white overflow-hidden'>

      {/* Background Effects */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/10 blur-[130px] rounded-full pointer-events-none'></div>

      {/* Grid pattern overlay */}
      <div
        className='absolute inset-0 opacity-[0.02] pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      ></div>


      {/* Top Border - gradient glow */}
      <div className='relative w-full h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent shadow-[0_0_15px_rgba(168,85,247,0.5)]'></div>


      <div className='relative max-w-[1240px] mx-auto px-5 pt-16 pb-8'>

        {/* Main Footer */}

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12'>


          {/* Brand Section */}

          <div>

            <NavLink
              to='/'
              className='inline-flex items-center gap-3 text-2xl font-bold text-white mb-5 group'
            >

              <div className='relative'>
                <div className='absolute inset-0 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500'></div>
                <div className='relative w-10 h-10 flex items-center justify-center rounded-lg 
                  bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 text-white
                  group-hover:rotate-12 transition-all duration-500
                  shadow-[0_0_20px_rgba(168,85,247,0.5)]'>
                  <FaCode size={19} />
                </div>
              </div>

              <span>
                Username
                <span className='bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent'>.</span>
              </span>

            </NavLink>


            <p className='text-sm text-violet-200/50 leading-7 max-w-xs'>
              Building modern digital experiences with creativity,
              clean code and passion for technology.
              Let's create something meaningful together.
            </p>


            {/* Social Links */}

            <div className='flex items-center gap-3 mt-7'>

              {socialLinks.map((social, i) => {

                const Icon = social.icon

                return (

                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    target='_blank'
                    rel='noreferrer'
                    className={`w-10 h-10 flex items-center justify-center rounded-lg 
                      ${social.bg} ${social.border} ${social.color}
                      ${social.hoverBg} ${social.hoverBorder} hover:text-white
                      hover:-translate-y-1 transition-all duration-300
                      hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]`}
                  >
                    <Icon size={16} />
                  </a>

                )

              })}

            </div>

          </div>



          {/* Quick Links */}

          <div>

            <h3 className='text-sm font-bold uppercase tracking-[3px] mb-7 flex items-center gap-2'>
              <span className='w-1 h-1 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]'></span>
              <span className='bg-gradient-to-r from-violet-200 to-fuchsia-200 bg-clip-text text-transparent'>
                Navigation
              </span>
            </h3>

            <ul className='space-y-4'>

              {quickLinks.map((link) => (

                <li key={link.to}>

                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `text-sm transition-all duration-300 hover:translate-x-1 inline-flex items-center gap-2 group/link ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-violet-200/50 hover:text-white'
                      }`
                    }
                  >
                    <span className='w-0 h-px bg-gradient-to-r from-violet-400 to-fuchsia-400 group-hover/link:w-3 transition-all duration-300'></span>
                    {link.label}
                  </NavLink>

                </li>

              ))}

            </ul>

          </div>



          {/* Services */}

          <div>

            <h3 className='text-sm font-bold uppercase tracking-[3px] mb-7 flex items-center gap-2'>
              <span className='w-1 h-1 rounded-full bg-fuchsia-400 shadow-[0_0_8px_rgba(236,72,153,0.8)]'></span>
              <span className='bg-gradient-to-r from-fuchsia-200 to-pink-200 bg-clip-text text-transparent'>
                What I Do
              </span>
            </h3>

            <ul className='space-y-4'>

              {services.map((service, i) => (

                <li
                  key={i}
                  className='text-sm text-violet-200/50 hover:text-white transition-colors duration-300 
                    cursor-default flex items-center gap-2 group/svc'
                >
                  <span className='w-1 h-1 rounded-full bg-violet-400/40 group-hover/svc:bg-violet-400 group-hover/svc:shadow-[0_0_8px_rgba(168,85,247,0.8)] transition-all duration-300'></span>
                  {service}
                </li>

              ))}

            </ul>

          </div>



          {/* Contact */}

          <div>

            <h3 className='text-sm font-bold uppercase tracking-[3px] mb-7 flex items-center gap-2'>
              <span className='w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]'></span>
              <span className='bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent'>
                Get In Touch
              </span>
            </h3>

            <ul className='space-y-5'>

              {contactInfo.map((item, i) => {

                const Icon = item.icon
                const Wrapper = item.href ? 'a' : 'div'

                return (

                  <li key={i}>

                    <Wrapper
                      {...(item.href ? { href: item.href } : {})}
                      className='flex items-center gap-3 text-sm text-violet-200/50 hover:text-white transition-colors duration-300 group/contact'
                    >

                      <span className={`w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg 
                        ${item.bg} border ${item.border} ${item.color}
                        group-hover/contact:scale-110 group-hover/contact:shadow-[0_0_15px_rgba(168,85,247,0.4)]
                        transition-all duration-300`}>
                        <Icon size={14} />
                      </span>

                      <span className='break-all'>
                        {item.text}
                      </span>

                    </Wrapper>

                  </li>

                )

              })}

            </ul>

          </div>

        </div>



        {/* Bottom Section */}

        <div className='mt-16 pt-7 border-t border-violet-400/15 flex flex-col sm:flex-row items-center justify-between gap-5'>


          {/* Copyright */}

          <p className='text-xs text-violet-300/40 text-center sm:text-left flex items-center flex-wrap justify-center gap-1.5'>

            © {currentYear} Username.

            Made with

            <FaHeart className='text-fuchsia-400 animate-pulse' size={10} />

            using

            <FaReact className='text-cyan-400' size={13} />

            <span className='bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent font-semibold'>
              React & Tailwind CSS.
            </span>

          </p>



          {/* Back To Top */}

          <button
            onClick={scrollToTop}
            aria-label='Back to top'
            className='group flex items-center gap-3 text-xs font-semibold text-violet-300/60 hover:text-white transition-colors duration-300'
          >

            Back to Top

            <span className='relative w-9 h-9 flex items-center justify-center rounded-lg 
              bg-violet-500/10 border border-violet-400/30 text-violet-300
              group-hover:bg-gradient-to-br group-hover:from-violet-500 group-hover:to-fuchsia-500 
              group-hover:border-transparent group-hover:text-white
              group-hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]
              transition-all duration-300'>

              <FaArrowUp size={13} className='group-hover:-translate-y-0.5 transition-transform duration-300' />

            </span>

          </button>

        </div>

      </div>

    </footer>

  )

}

export default Footer
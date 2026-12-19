import React from 'react'
import { NavLink } from 'react-router-dom'

import {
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

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const currentYear = new Date().getFullYear()

  // Accent colors rotate: lime, cyan, pink (full class names so Tailwind can see them)
  const socialLinks = [
    { icon: FaGithub, label: 'GitHub', href: '#', color: 'text-[#B6FF3B]', hoverBorder: 'hover:border-[#B6FF3B]/60', hoverGlow: 'hover:shadow-[0_0_20px_rgba(182,255,59,0.25)]' },
    { icon: FaLinkedin, label: 'LinkedIn', href: '#', color: 'text-[#3BE8FF]', hoverBorder: 'hover:border-[#3BE8FF]/60', hoverGlow: 'hover:shadow-[0_0_20px_rgba(59,232,255,0.25)]' },
    { icon: FaTwitter, label: 'Twitter', href: '#', color: 'text-[#FF5C7A]', hoverBorder: 'hover:border-[#FF5C7A]/60', hoverGlow: 'hover:shadow-[0_0_20px_rgba(255,92,122,0.25)]' },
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
    'AI / Machine Learning',
    'Cybersecurity',
    'Graphic Designing',
    'C++ Programming',
  ]

  // EDIT: put your real email and phone number here
  const contactInfo = [
    {
      icon: FaEnvelope,
      text: 'your-email@example.com',
      href: 'mailto:your-email@example.com',
      color: 'text-[#B6FF3B]',
      border: 'border-[#B6FF3B]/30',
      bg: 'bg-[#B6FF3B]/10',
    },
    {
      icon: FaPhoneAlt,
      text: '+92 XXX XXXXXXX',
      href: 'tel:+92XXXXXXXXXX',
      color: 'text-[#3BE8FF]',
      border: 'border-[#3BE8FF]/30',
      bg: 'bg-[#3BE8FF]/10',
    },
    {
      icon: FaMapMarkerAlt,
      text: 'Pakistan',
      href: null,
      color: 'text-[#FF5C7A]',
      border: 'border-[#FF5C7A]/30',
      bg: 'bg-[#FF5C7A]/10',
    },
  ]

  return (

    <footer className='relative w-full bg-[#07090A] text-[#E9F1EC] overflow-hidden'>

      {/* Background Effects */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-[#B6FF3B]/[0.06] blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-[#3BE8FF]/[0.06] blur-[130px] rounded-full pointer-events-none'></div>

      {/* Grid pattern overlay */}
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 100%, #000 10%, transparent 70%)',
          maskImage: 'radial-gradient(ellipse at 50% 100%, #000 10%, transparent 70%)'
        }}
      ></div>


      {/* Top Border - lime glow */}
      <div className='relative w-full h-px bg-gradient-to-r from-transparent via-[#B6FF3B]/60 to-transparent shadow-[0_0_15px_rgba(182,255,59,0.4)]'></div>


      <div className='relative max-w-[1240px] mx-auto px-5 pt-16 pb-8'>

        {/* Main Footer */}

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12'>


          {/* Brand Section */}

          <div>

            <NavLink
              to='/'
              end
              className={`inline-flex items-center gap-0.5 text-xl font-bold mb-5 ${mono}`}
            >
              <span className='text-[#B6FF3B]'>MD BILAL</span>
      
            </NavLink>


            <p className='text-sm text-[#9DB0A7] leading-7 max-w-xs'>
              Building modern digital experiences with creativity,
              clean code and a security-first mindset.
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
                    className={`w-11 h-11 flex items-center justify-center rounded-lg
                      bg-[#0E1214] border border-[#2A3539] ${social.color}
                      ${social.hoverBorder} ${social.hoverGlow} hover:text-white
                      hover:-translate-y-1 transition-all duration-300`}
                  >
                    <Icon size={16} />
                  </a>

                )

              })}

            </div>

          </div>



          {/* Quick Links */}

          <div>

            <h3 className={`text-sm font-bold text-[#B6FF3B] mb-7 ${mono}`}>
              {'// navigation'}
            </h3>

            <ul className='space-y-1'>

              {quickLinks.map((link) => (

                <li key={link.to}>

                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `text-sm min-h-[44px] transition-all duration-300 hover:translate-x-1 inline-flex items-center gap-2 group/link ${mono} ${
                        isActive
                          ? 'text-[#B6FF3B] font-bold'
                          : 'text-[#9DB0A7] hover:text-white'
                      }`
                    }
                  >
                    <span className='w-0 h-px bg-[#B6FF3B] group-hover/link:w-3 transition-all duration-300'></span>
                    /{link.label.toLowerCase()}
                  </NavLink>

                </li>

              ))}

            </ul>

          </div>



          {/* Services */}

          <div>

            <h3 className={`text-sm font-bold text-[#3BE8FF] mb-7 ${mono}`}>
              {'// what_i_do'}
            </h3>

            <ul className='space-y-4'>

              {services.map((service, i) => (

                <li
                  key={i}
                  className={`text-sm text-[#9DB0A7] hover:text-white transition-colors duration-300
                    cursor-default flex items-center gap-2 group/svc ${mono}`}
                >
                  <span className='text-[#3BE8FF]/50 group-hover/svc:text-[#3BE8FF] transition-colors duration-300'>&gt;</span>
                  {service}
                </li>

              ))}

            </ul>

          </div>



          {/* Contact */}

          <div>

            <h3 className={`text-sm font-bold text-[#FF5C7A] mb-7 ${mono}`}>
              {'// get_in_touch'}
            </h3>

            <ul className='space-y-5'>

              {contactInfo.map((item, i) => {

                const Icon = item.icon
                const Wrapper = item.href ? 'a' : 'div'

                return (

                  <li key={i}>

                    <Wrapper
                      {...(item.href ? { href: item.href } : {})}
                      className='flex items-center gap-3 text-sm text-[#9DB0A7] hover:text-white transition-colors duration-300 group/contact'
                    >

                      <span className={`w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg
                        ${item.bg} border ${item.border} ${item.color}
                        group-hover/contact:scale-110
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

        <div className='mt-16 pt-7 border-t border-[#1D2528] flex flex-col sm:flex-row items-center justify-between gap-5'>


          {/* Copyright */}

          <p className={`text-xs text-[#8FA39A] text-center sm:text-left flex items-center flex-wrap justify-center gap-1.5 ${mono}`}>

            © {currentYear} MD.Bilal.

            Made with

            <FaHeart className='text-[#FF5C7A] animate-pulse motion-reduce:animate-none' size={10} aria-label='love' />

            using

            <FaReact className='text-[#3BE8FF]' size={13} aria-hidden='true' />

            <span className='text-[#B6FF3B] font-bold'>
              React & Tailwind CSS.
            </span>

          </p>



          {/* Back To Top */}

          <button
            type='button'
            onClick={scrollToTop}
            aria-label='Back to top'
            className={`group flex items-center gap-3 min-h-[44px] text-xs font-bold text-[#9DB0A7] hover:text-white transition-colors duration-300 ${mono}`}
          >

            cd ~ (back to top)

            <span className='w-9 h-9 flex items-center justify-center rounded-lg
              bg-[#0E1214] border border-[#2A3539] text-[#B6FF3B]
              group-hover:bg-[#B6FF3B] group-hover:border-transparent group-hover:text-[#07090A]
              group-hover:shadow-[0_0_20px_rgba(182,255,59,0.5)]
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
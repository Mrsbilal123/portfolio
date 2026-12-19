import React, { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { GiHamburgerMenu } from 'react-icons/gi'
import { ImCross } from 'react-icons/im'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'

// Fonts: add JetBrains Mono to index.html (see note in chat)
const mono = "font-['JetBrains_Mono',monospace]"

const Navbar = () => {

  const [menu, openMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const changeState = () => openMenu(!menu)
  const closeMenu = () => openMenu(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [menu])

  const navStyle = ({ isActive }) =>
    `relative inline-flex items-center min-h-[44px] px-4 text-sm font-medium rounded-lg border
    transition-all duration-300 ${mono}
    ${isActive
      ? 'text-[#B6FF3B] bg-[#B6FF3B]/10 border-[#B6FF3B]/30 shadow-[0_0_20px_rgba(182,255,59,0.12)]'
      : 'text-[#E9F1EC]/70 border-transparent hover:text-[#E9F1EC] hover:border-[#2A3539] hover:bg-white/[0.03]'
    }`

  const mobileStyle = ({ isActive }) =>
    `flex items-center gap-3 px-5 py-4 rounded-xl border transition-all duration-300 ${mono}
    ${isActive
      ? 'text-[#B6FF3B] bg-[#B6FF3B]/10 border-[#B6FF3B]/40'
      : 'text-[#E9F1EC]/75 border-[#1D2528] hover:text-[#E9F1EC] hover:border-[#2A3539] hover:bg-white/[0.03]'
    }`

  const links = [
    { to: '/', label: 'Home' },
    { to: '/contact', label: 'Contact' },
    { to: '/about', label: 'About' },
    { to: '/registration', label: 'Registration' },
  ]

  return (

    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300
      bg-[#07090A]/85 backdrop-blur-xl border-b border-[#1D2528]
      ${scrolled ? 'shadow-[0_10px_40px_rgba(182,255,59,0.08)]' : ''}`}
    >

      <div
        className={`max-w-[1350px] mx-auto px-5 md:px-8 flex items-center justify-between
        transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}
      >

        {/* Logo: terminal prompt */}
        <NavLink
          to='/'
          onClick={closeMenu}
          className={`flex items-center gap-0.5 text-base sm:text-lg font-bold ${mono}`}
        >
          <span className='text-[#B6FF3B]'>MD BILAL</span>
          
          <span
            aria-hidden='true'
            className='ml-1.5 inline-block h-5 w-2.5 bg-[#B6FF3B] animate-pulse motion-reduce:animate-none'
          ></span>
        </NavLink>


        {/* Desktop Navigation */}
        <nav className='hidden md:block' aria-label='Main'>
          <ul className='flex items-center gap-1'>

            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className={navStyle}>
                  /{link.label.toLowerCase()}
                </NavLink>
              </li>
            ))}

            <li className='ml-3'>
              <NavLink
                to='/login'
                className={`relative overflow-hidden inline-flex items-center gap-2
                min-h-[44px] px-5 rounded-lg text-sm font-bold
                bg-[#B6FF3B] text-[#07090A] transition-all duration-300
                hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(182,255,59,0.45)]
                group/login ${mono}`}
              >
                <span className='relative z-10 flex items-center gap-2'>
                  Login
                  <FaArrowUpRightFromSquare
                    size={11}
                    className='transition-transform duration-300
                    group-hover/login:translate-x-0.5 group-hover/login:-translate-y-0.5'
                  />
                </span>
                {/* Shine sweep */}
                <span
                  aria-hidden='true'
                  className='absolute inset-0 -translate-x-full
                  bg-gradient-to-r from-transparent via-white/40 to-transparent
                  group-hover/login:translate-x-full transition-transform duration-700'
                ></span>
              </NavLink>
            </li>

          </ul>
        </nav>


        {/* Mobile Menu Button */}
        <button
          onClick={changeState}
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          className='md:hidden z-[60] relative w-11 h-11 flex items-center
          justify-center rounded-lg bg-[#0E1214] border border-[#2A3539]
          text-[#B6FF3B] hover:border-[#B6FF3B]/50 hover:text-white
          transition-all duration-300 hover:scale-105 active:scale-95'
        >
          {!menu && (
            <span
              aria-hidden='true'
              className='absolute inset-0 rounded-lg border border-[#B6FF3B]/40
              animate-ping opacity-30 pointer-events-none motion-reduce:animate-none'
            ></span>
          )}

          {menu
            ? <ImCross size={17} />
            : <GiHamburgerMenu size={23} />
          }
        </button>

      </div>


      {/* Glow line */}
      <div
        aria-hidden='true'
        className='absolute bottom-0 left-0 w-full h-px
        bg-gradient-to-r from-transparent via-[#B6FF3B]/60 to-transparent'
      ></div>


      {/* Mobile Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 top-0 bg-[#07090A]/90 backdrop-blur-md z-40 md:hidden
        transition-all duration-300 ${
          menu ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      ></div>


      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 left-0 w-[82%] max-w-[350px] h-screen
        bg-[#07090A] border-r border-[#1D2528] z-50 md:hidden
        transition-all duration-500 ease-in-out
        ${menu ? 'translate-x-0 visible' : '-translate-x-full invisible'}`}
      >

        {/* Decorative glows */}
        <div className='absolute top-1/4 -right-20 w-56 h-56 rounded-full
          bg-[#B6FF3B]/10 blur-3xl pointer-events-none'></div>
        <div className='absolute bottom-1/4 -left-20 w-48 h-48 rounded-full
          bg-[#3BE8FF]/10 blur-3xl pointer-events-none'></div>


        {/* Sidebar Header */}
        <div className='h-20 px-6 flex items-center justify-between border-b border-[#1D2528] relative z-10'>

          <NavLink
            to='/'
            onClick={closeMenu}
            className={`flex items-center gap-0.5 text-lg font-bold ${mono}`}
          >
            <span className='text-[#B6FF3B]'>MD BILAL</span>
            
          </NavLink>

          <button
            onClick={closeMenu}
            aria-label='Close menu'
            className='w-11 h-11 flex items-center justify-center rounded-lg
            bg-[#0E1214] border border-[#2A3539] text-[#B6FF3B]
            hover:border-[#B6FF3B]/50 hover:text-white transition-all'
          >
            <ImCross size={15} />
          </button>

        </div>


        {/* Sidebar Navigation */}
        <nav className='p-5 mt-6 relative z-10' aria-label='Mobile'>

          <p className={`text-[11px] uppercase tracking-[3px] text-[#8FA39A] px-1 mb-5 ${mono}`}>
            {'// navigation'}
          </p>

          <ul className='flex flex-col gap-3'>

            {links.map((link, i) => (
              <li
                key={link.to}
                className={`transition-all duration-500 ${
                  menu ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}
                style={{ transitionDelay: menu ? `${150 + i * 70}ms` : '0ms' }}
              >
                <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu} className={mobileStyle}>
                  <span className='text-[#8FA39A]'>0{i + 1}</span>
                  /{link.label.toLowerCase()}
                </NavLink>
              </li>
            ))}

            <li
              className={`mt-4 transition-all duration-500 ${
                menu ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
              }`}
              style={{ transitionDelay: menu ? '450ms' : '0ms' }}
            >
              <NavLink
                to='/login'
                onClick={closeMenu}
                className={`flex items-center justify-center gap-3 min-h-[52px] p-4 rounded-xl
                bg-[#B6FF3B] text-[#07090A] font-bold
                hover:shadow-[0_0_25px_rgba(182,255,59,0.4)]
                transition-all duration-300 ${mono}`}
              >
                Login
                <FaArrowUpRightFromSquare size={13} />
              </NavLink>
            </li>

          </ul>
        </nav>


        {/* Sidebar Bottom */}
        <div className='absolute bottom-8 left-6 right-6 z-10'>
          <div className='h-px bg-gradient-to-r from-transparent via-[#B6FF3B]/40 to-transparent mb-5'></div>
          <p className={`text-xs text-[#8FA39A] tracking-[2px] uppercase ${mono}`}>
            {'// personal portfolio'}
          </p>
          <p className={`text-xs text-[#8FA39A] mt-3 ${mono}`}>
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

      </aside>

    </header>

  )
}

export default Navbar
import React, { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { GiHamburgerMenu } from 'react-icons/gi'
import { ImCross } from 'react-icons/im'
import { FaCode, FaArrowUpRightFromSquare } from 'react-icons/fa6'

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
    `relative px-5 py-3 text-sm font-medium rounded-xl transition-all duration-300
    ${isActive
      ? 'text-white bg-gradient-to-b from-violet-500/20 to-fuchsia-500/10 border border-violet-400/30 shadow-[0_0_20px_rgba(168,85,247,0.25)]'
      : 'text-violet-200/60 border border-transparent hover:text-white hover:border-violet-400/20 hover:bg-white/[0.03]'
    }
    after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-[1px] 
    after:h-[2px] after:rounded-full after:transition-all after:duration-300
    ${isActive
      ? 'after:w-8 after:bg-gradient-to-r after:from-violet-400 after:to-fuchsia-400 after:shadow-[0_0_10px_rgba(168,85,247,0.9)]'
      : 'after:w-0 after:bg-gradient-to-r after:from-violet-400 after:to-fuchsia-400 hover:after:w-4'
    }`

  const mobileStyle = ({ isActive }) =>
    `block px-5 py-4 rounded-xl transition-all duration-300 border relative overflow-hidden
    ${isActive
      ? 'text-white bg-gradient-to-r from-violet-500/20 to-fuchsia-500/10 border-violet-400/40 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
      : 'text-violet-200/70 border-white/[0.06] hover:text-white hover:border-violet-400/20 hover:bg-white/[0.03]'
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
      bg-[#0a0612]/80 backdrop-blur-2xl border-b border-violet-500/10
      ${scrolled ? 'shadow-[0_10px_40px_rgba(139,92,246,0.15)]' : ''}`}
    >

      <div
        className={`max-w-[1350px] mx-auto px-5 md:px-8 flex items-center justify-between 
        transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}
      >

        {/* Logo */}
        <NavLink to='/' onClick={closeMenu} className='flex items-center gap-3 group'>

          <div className='relative'>
            {/* Glow behind logo */}
            <div className='absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500'></div>

            <div
              className='relative w-10 h-10 flex items-center justify-center rounded-xl 
              bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 
              text-white transition-all duration-500 
              group-hover:rotate-12 group-hover:scale-110
              shadow-[0_0_25px_rgba(168,85,247,0.6)]'
            >
              <FaCode size={18} />
            </div>
          </div>

          <span className='text-2xl font-bold tracking-tight text-white'>
            Bilal
            <span className='bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent'>.</span>
          </span>

        </NavLink>


        {/* Desktop Navigation */}
        <nav className='hidden md:block'>
          <ul className='flex items-center gap-2'>

            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={navStyle}>
                  {link.label}
                </NavLink>
              </li>
            ))}

            <li className='ml-3'>
              <NavLink
                to='/login'
                className='relative overflow-hidden flex items-center gap-2 
                px-6 py-3 rounded-xl text-sm font-semibold 
                text-white transition-all duration-300 
                bg-gradient-to-r from-violet-600 to-fuchsia-600
                hover:from-violet-500 hover:to-fuchsia-500
                hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)]
                border border-violet-400/30 group/login'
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
                  className='absolute inset-0 -translate-x-full 
                  bg-gradient-to-r from-transparent via-white/30 to-transparent 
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
          justify-center rounded-xl bg-violet-500/10 border border-violet-400/30 
          text-violet-200 hover:bg-violet-500/20 hover:text-white 
          transition-all duration-300 hover:scale-105 active:scale-95'
        >
          {!menu && (
            <span
              className='absolute inset-0 rounded-xl border border-violet-400/40 
              animate-ping opacity-30 pointer-events-none'
            ></span>
          )}

          {menu
            ? <ImCross size={17} />
            : <GiHamburgerMenu size={23} />
          }
        </button>

      </div>


      {/* Animated gradient line */}
      <div className='absolute bottom-0 left-0 w-full h-[1px] overflow-hidden'>
        <div
          className='h-full w-[200%] bg-gradient-to-r 
          from-transparent via-violet-500 to-transparent 
          animate-[slide_4s_linear_infinite]'
        ></div>
      </div>


      {/* Mobile Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 top-0 bg-[#0a0612]/90 backdrop-blur-md z-40 md:hidden 
        transition-all duration-300 ${
          menu ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      ></div>


      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 left-0 w-[82%] max-w-[350px] h-screen 
        bg-[#0a0612] border-r border-violet-500/20 z-50 md:hidden 
        transition-transform duration-500 ease-in-out 
        ${menu ? 'translate-x-0' : '-translate-x-full'}`}
      >

        {/* Decorative glows */}
        <div className='absolute top-1/4 -right-20 w-56 h-56 rounded-full 
          bg-violet-600/20 blur-3xl pointer-events-none'></div>
        <div className='absolute bottom-1/4 -left-20 w-48 h-48 rounded-full 
          bg-fuchsia-600/15 blur-3xl pointer-events-none'></div>


        {/* Sidebar Header */}
        <div className='h-20 px-6 flex items-center justify-between border-b border-violet-500/15 relative z-10'>

          <NavLink
            to='/'
            onClick={closeMenu}
            className='flex items-center gap-3 text-xl font-bold text-white group'
          >
            <div className='relative'>
              <div className='absolute inset-0 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 blur-md opacity-60 group-hover:opacity-100 transition-opacity'></div>
              <div
                className='relative w-9 h-9 flex items-center justify-center rounded-lg 
                bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 
                text-white transition-all duration-500 group-hover:rotate-12'
              >
                <FaCode size={16} />
              </div>
            </div>
            Username
            <span className='bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent'>.</span>
          </NavLink>

          <button
            onClick={closeMenu}
            aria-label='Close menu'
            className='w-10 h-10 flex items-center justify-center rounded-lg 
            bg-violet-500/10 border border-violet-400/30 text-violet-200 
            hover:bg-violet-500/20 hover:text-white transition-all'
          >
            <ImCross size={15} />
          </button>

        </div>


        {/* Sidebar Navigation */}
        <nav className='p-5 mt-6 relative z-10'>

          <p className='text-[10px] uppercase tracking-[4px] text-violet-300/40 px-5 mb-5'>
            Navigation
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
                <NavLink to={link.to} onClick={closeMenu} className={mobileStyle}>
                  {link.label}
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
                className='flex items-center justify-center gap-3 p-4 rounded-xl 
                bg-gradient-to-r from-violet-600 to-fuchsia-600 
                text-white font-semibold 
                hover:from-violet-500 hover:to-fuchsia-500 
                hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]
                transition-all duration-300'
              >
                Login
                <FaArrowUpRightFromSquare size={13} />
              </NavLink>
            </li>

          </ul>
        </nav>


        {/* Sidebar Bottom */}
        <div className='absolute bottom-8 left-6 right-6 z-10'>
          <div className='h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent mb-5'></div>
          <p className='text-xs text-violet-300/50 tracking-[3px] uppercase'>
            Personal Portfolio
          </p>
          <p className='text-xs text-violet-300/30 mt-3'>
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

      </aside>

    </header>

  )
}

export default Navbar
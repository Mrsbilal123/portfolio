import React from 'react'
import { ReactTyped } from "react-typed"
import { FaArrowAltCircleRight, FaCode, FaShieldAlt } from "react-icons/fa"
import { FiArrowUpRight } from "react-icons/fi"
import profilePic from '../Images/my.png'

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"
const display = "font-['Syne',sans-serif]"

const Hero = () => {

  return (
    <div className='relative text-[#E9F1EC] overflow-hidden min-h-[85vh] bg-[#07090A]'>

      {/* Background Effects */}
      <div className='absolute -top-24 right-[6%] w-[480px] h-[480px] bg-[#B6FF3B]/[0.14] rounded-full blur-[130px] pointer-events-none animate-pulse motion-reduce:animate-none'></div>
      <div className='absolute -bottom-40 -left-20 w-[460px] h-[460px] bg-[#3BE8FF]/[0.12] rounded-full blur-[130px] pointer-events-none animate-pulse motion-reduce:animate-none'></div>

      {/* Grid Pattern */}
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 30%, transparent 78%)',
          maskImage: 'radial-gradient(ellipse at 50% 30%, #000 30%, transparent 78%)'
        }}
      ></div>

      {/* Main Hero */}
      <div className='relative max-w-[1350px] mx-auto px-6 md:px-10 py-16 md:py-24 min-h-[85vh] flex items-center'>

        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-14 items-center'>

          {/* Left Content */}
          <div className='flex flex-col items-center md:items-start text-center md:text-left'>

            {/* Status */}
            <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-lg border border-[#1D2528] bg-[#0E1214] mb-7 ${mono}`}>

              <span className='relative flex w-2.5 h-2.5'>
                <span className='absolute inset-0 rounded-full bg-[#B6FF3B] animate-ping opacity-75 motion-reduce:animate-none'></span>
                <span className='relative w-2.5 h-2.5 rounded-full bg-[#B6FF3B]'></span>
              </span>

              <span className='text-xs text-[#8FA39A]'>
                {'// available for work'}
              </span>

            </div>

            {/* Headline */}
            <h1 className={`text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-extrabold tracking-[-0.04em] leading-[1.02] ${display}`}>
              <span
                className='block text-transparent'
                style={{ WebkitTextStroke: '2px #E9F1EC' }}
              >
                Smart.
              </span>
              <span className='block text-[#B6FF3B]'>Secure.</span>
              <span className='block'>Full-stack.</span>
            </h1>

            {/* Name + Profession */}
            <div className={`flex flex-col sm:flex-row flex-wrap items-center md:items-start gap-x-3 gap-y-1 mt-8 text-lg md:text-xl ${mono}`}>

              <p className='font-bold'>
                <span className='text-[#8FA39A]'></span>
                MD.Bilal
                <span className='text-[#8FA39A] font-normal'> is a</span>
              </p>

              <ReactTyped
                className='font-bold text-[#B6FF3B] min-h-[1.5em]'
                strings={[
                  "MERN Stack Developer",
                  "AI Developer",
                  "Cybersecurity Enthusiast",
                  "Creative Developer"
                ]}
                typeSpeed={50}
                backSpeed={35}
                loop
              />

            </div>

            {/* Description */}
            <p className='text-[#9DB0A7] text-base md:text-lg leading-8 mt-7 max-w-[570px]'>
              I build fast, modern web apps with the MERN stack, add AI to make them smarter, and test them with a cybersecurity mindset so they stay safe. My goal is to create digital experiences that people love and can trust.
            </p>

            {/* Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 mt-9 w-full sm:w-auto'>

              <button
                type='button'
                className={`group relative overflow-hidden flex items-center justify-center gap-3 min-h-[56px] px-8 py-4 rounded-xl font-bold text-[#07090A] bg-[#B6FF3B] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(182,255,59,0.45)] ${mono}`}
              >

                <span className='relative z-10 flex items-center gap-3'>
                  more_details
                  <FaArrowAltCircleRight className='text-lg group-hover:translate-x-2 transition-transform duration-300'/>
                </span>

                <span aria-hidden='true' className='absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:translate-x-full transition-transform duration-700'></span>

              </button>

              <button
                type='button'
                className={`group flex items-center justify-center gap-3 min-h-[56px] px-8 py-4 border border-[#2A3539] text-[#E9F1EC] rounded-xl font-medium bg-white/[0.03] hover:border-[#B6FF3B]/60 hover:text-white hover:shadow-[0_0_25px_rgba(182,255,59,0.15)] transition-all duration-300 hover:-translate-y-1 ${mono}`}
              >

                <span>download_cv</span>
                <FiArrowUpRight size={19} className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300'/>

              </button>

            </div>

            {/* Bottom Text */}
            <div className='flex items-center gap-4 mt-12'>
              <div className='w-12 h-px bg-gradient-to-r from-[#B6FF3B] to-transparent'></div>

              <p className={`text-[#8FA39A] text-xs tracking-[3px] uppercase ${mono}`}>
                MERN · AI · Cybersecurity
              </p>
            </div>

          </div>

          {/* Right Profile Image */}
          <div className='relative flex justify-center items-center'>

            <div className='relative w-full max-w-[430px]'>

              {/* Gradient Frame */}
              <div className='p-[3px] rounded-[40px] bg-gradient-to-br from-[#B6FF3B] via-[#3BE8FF] to-[#B6FF3B]/40'>

                <div className='relative aspect-[4/5] rounded-[37px] overflow-hidden bg-[#0E1214]'>

                  <img
                    src={profilePic}
                    alt="Bilal - Developer"
                    className='w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105'
                  />

                  {/* Image Overlay */}
                  <div className='absolute inset-0 bg-gradient-to-t from-[#07090A]/60 via-transparent to-transparent pointer-events-none'></div>

                </div>

              </div>

              {/* Floating Badge: Secure by design */}
              <div className={`absolute -top-5 -right-2 md:-right-5 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#3BE8FF] text-[#07090A] text-xs font-bold rotate-[4deg] shadow-[0_0_30px_rgba(59,232,255,0.35)] ${mono}`}>

                <FaShieldAlt size={15} />
                Secure by design

              </div>

              {/* Floating Code Badge */}
              <div className='absolute top-24 -left-3 md:-left-6 w-14 h-14 bg-[#B6FF3B] text-[#07090A] rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(182,255,59,0.45)] -rotate-12 hover:rotate-0 transition-all duration-500'>

                <FaCode size={24}/>

              </div>

              {/* Floating Terminal Card */}
              <div className={`absolute bottom-8 -left-3 md:-left-8 px-5 py-4 bg-[#0B0F11]/90 backdrop-blur-xl border border-[#1D2528] rounded-xl text-xs leading-6 ${mono}`}>

                <p><span className='text-[#B6FF3B]'>$</span> npm run deploy</p>
                <p className='text-[#8FA39A]'>✓ build passed</p>
                <p className='text-[#8FA39A]'>✓ security checks passed</p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Hero
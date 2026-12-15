
import React from 'react'
import { ReactTyped } from "react-typed"
import { FaArrowAltCircleRight, FaCode } from "react-icons/fa"
import { FiArrowUpRight } from "react-icons/fi"
import profilePic from '../Images/my.png'

const Hero = () => {

  return (
    <div className='relative text-white overflow-hidden min-h-[85vh] bg-[#0a0612]'>

      {/* Background Effects */}
      <div className='absolute top-20 left-0 w-96 h-96 bg-violet-600/20 rounded-full blur-[130px] pointer-events-none'></div>
      <div className='absolute bottom-0 right-0 w-[500px] h-[500px] bg-fuchsia-600/15 rounded-full blur-[140px] pointer-events-none'></div>
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/[0.05] rounded-full blur-[150px] pointer-events-none'></div>

      {/* Grid Pattern */}
      <div
        className='absolute inset-0 opacity-[0.03] pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      ></div>

      {/* Main Hero */}
      <div className='relative max-w-[1350px] mx-auto px-6 md:px-10 py-16 md:py-24 min-h-[85vh] flex items-center'>

        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>

          {/* Left Content */}
          <div className='flex flex-col items-center md:items-start text-center md:text-left'>

            {/* Status */}
            <div className='inline-flex items-center gap-3 px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 mb-7 shadow-[0_0_20px_rgba(16,185,129,0.15)]'>

              <span className='relative flex w-2.5 h-2.5'>
                <span className='absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75'></span>
                <span className='relative w-2.5 h-2.5 rounded-full bg-emerald-400'></span>
              </span>

              <span className='text-xs text-emerald-300 tracking-[3px] uppercase font-medium'>
                Available for Work
              </span>

            </div>

            {/* Introduction */}
            <p className='text-violet-300/70 text-lg md:text-xl font-medium mb-3 tracking-wide'>
              Hello, I'm
            </p>

            {/* Username */}
            <h1 className='text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight'>
              <span className='bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent'>
                MD.Bilal
              </span>
            </h1>

            {/* Profession */}
            <div className='flex flex-col sm:flex-row flex-wrap items-center md:items-start gap-2 mt-5'>

              <p className='text-violet-300/70 text-xl md:text-2xl font-medium'>
                I'm a
              </p>

              <ReactTyped
                className='text-xl md:text-2xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent min-h-[1.5em]'
                strings={[
                  "MERN Stack Developer",
                  "Frontend Developer",
                  "Web Developer",
                  "Creative Developer"
                   
                ]}
                typeSpeed={50}
                backSpeed={35}
                loop
              />

            </div>

            {/* Description */}
            <p className='text-violet-200/50 text-sm sm:text-base md:text-lg leading-8 mt-7 max-w-[570px]'>
              I am passionate about technology and web development. I enjoy creating modern, responsive and user-friendly websites using modern technologies. My goal is to build creative digital experiences and continuously improve my development skills.
            </p>

            {/* Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 mt-9 w-full sm:w-auto'>

              <button className='group relative overflow-hidden flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 transition-all duration-300 hover:-translate-y-1 shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] border border-violet-400/30'>

                <span className='relative z-10 flex items-center gap-3'>
                  More Details
                  <FaArrowAltCircleRight className='text-lg group-hover:translate-x-2 transition-transform duration-300'/>
                </span>

                <span className='absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700'></span>

              </button>

              <button className='group flex items-center justify-center gap-3 px-8 py-4 border border-violet-400/30 text-violet-100 rounded-xl font-semibold bg-violet-500/[0.05] backdrop-blur-sm hover:bg-violet-500/15 hover:border-violet-400/60 hover:text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transition-all duration-300 hover:-translate-y-1'>

                <span>Download CV</span>
                <FiArrowUpRight size={19} className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300'/>

              </button>

            </div>

            {/* Bottom Text */}
            <div className='flex items-center gap-4 mt-12'>
              <div className='w-12 h-px bg-gradient-to-r from-violet-500 to-transparent'></div>

              <p className='text-violet-300/40 text-xs tracking-[4px] uppercase'>
                Creative Mind · Digital World
              </p>
            </div>

          </div>

          {/* Right Profile Image */}
          <div className='relative flex justify-center items-center'>

            <div className='relative w-full max-w-[430px] aspect-square flex items-center justify-center'>

              {/* Rotating Gradient Ring */}
              <div className='absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-2xl animate-pulse'></div>

              {/* Outer Frame */}
              <div className='absolute inset-4 border border-violet-400/20 rounded-[35px] rotate-6 shadow-[0_0_30px_rgba(168,85,247,0.15)]'></div>

              {/* Inner Frame */}
              <div className='absolute inset-4 border border-fuchsia-400/25 rounded-[35px] -rotate-3 shadow-[0_0_30px_rgba(236,72,153,0.15)]'></div>

              {/* Corner Accents */}
              <div className='absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-violet-400/60 rounded-tl-xl'></div>

              <div className='absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-fuchsia-400/60 rounded-br-xl'></div>

              {/* Profile Image */}
              <div className='relative w-[85%] h-[85%] rounded-[30px] border border-violet-400/20 overflow-hidden shadow-[inset_0_0_40px_rgba(168,85,247,0.1)]'>

                <img
                  src={profilePic}
                  alt="Bilal - Developer"
                  className='w-full h-full object-cover object-center rounded-[30px] transition-transform duration-700 hover:scale-105'
                />

                {/* Image Overlay */}
                <div className='absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/20 pointer-events-none'></div>

                {/* Animated Glow */}
                <div className='absolute -top-10 -right-10 w-32 h-32 bg-violet-500/20 rounded-full blur-2xl animate-pulse pointer-events-none'></div>

                <div className='absolute -bottom-10 -left-10 w-32 h-32 bg-fuchsia-500/20 rounded-full blur-2xl animate-pulse pointer-events-none'></div>

              </div>

              {/* Floating Badge */}
              <div className='absolute bottom-10 -left-2 md:-left-5 px-5 py-4 bg-[#150d24]/90 backdrop-blur-xl border border-violet-400/30 rounded-xl shadow-[0_0_30px_rgba(168,85,247,0.3)]'>

                <p className='bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent font-bold text-lg'>
                  Creative
                </p>

                <p className='text-violet-300/50 text-xs tracking-widest'>
                  DEVELOPER
                </p>

              </div>

              {/* Floating Code Badge */}
              <div className='absolute top-10 -right-2 md:-right-4 w-14 h-14 bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(168,85,247,0.6)] rotate-12 hover:rotate-0 transition-all duration-500'>

                <FaCode size={24}/>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Hero

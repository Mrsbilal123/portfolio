
import React from 'react'
import myPic from '../Images/ecommerce.png'
import { FaArrowRight, FaCode } from 'react-icons/fa'

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"
const display = "font-['Syne',sans-serif]"

const Main = () => {

    return (

        <section className='relative w-full py-20 px-5 md:px-8 bg-[#07090A] text-[#E9F1EC] overflow-hidden'>

            {/* Background Effects */}
            <div className='absolute top-20 -left-20 w-96 h-96 bg-[#B6FF3B]/[0.10] blur-[130px] rounded-full pointer-events-none'></div>
            <div className='absolute bottom-0 -right-20 w-96 h-96 bg-[#3BE8FF]/[0.10] blur-[130px] rounded-full pointer-events-none'></div>

            {/* Grid Pattern */}
            <div
                aria-hidden='true'
                className='absolute inset-0 pointer-events-none'
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
                    backgroundSize: '56px 56px',
                    WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, #000 25%, transparent 75%)',
                    maskImage: 'radial-gradient(ellipse at 50% 40%, #000 25%, transparent 75%)'
                }}
            ></div>

            <div className='relative max-w-[1350px] mx-auto'>

                {/* Section Heading */}
                <div className='mb-16 flex flex-col items-center md:items-start text-center md:text-left'>

                    <p className={`text-[#B6FF3B] text-sm font-bold mb-4 ${mono}`}>
                        02 / projects
                    </p>

                    <h2 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.05] ${display}`}>
                        Featured{' '}
                        <span className='text-[#B6FF3B]'>
                            Project.
                        </span>
                    </h2>

                    <p className={`text-[#8FA39A] text-sm mt-5 ${mono}`}>
                        {'// my recent work'}
                    </p>

                </div>

                {/* Project Grid */}
                <div className='grid md:grid-cols-2 gap-12 lg:gap-20 items-center'>

                    {/* Left Image */}
                    <div className='relative group'>

                        <div className='absolute -inset-6 bg-gradient-to-r from-[#B6FF3B]/20 via-[#3BE8FF]/15 to-[#B6FF3B]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none'></div>

                        <div className='relative bg-[#0E1214] border border-[#1D2528] rounded-[22px] overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#B6FF3B]/50'>

                            {/* Window Bar */}
                            <div className='flex items-center gap-2 px-5 py-3.5 border-b border-[#1D2528]'>

                                <span className='w-3 h-3 rounded-full bg-[#FF5C7A]'></span>
                                <span className='w-3 h-3 rounded-full bg-[#FFC857]'></span>
                                <span className='w-3 h-3 rounded-full bg-[#B6FF3B]'></span>

                                <span className={`ml-3 text-xs text-[#8FA39A] ${mono}`}>
                                    ecommerce-platform.jsx
                                </span>

                            </div>

                            <div className='relative'>

                                <img
                                    src={myPic}
                                    alt="E-Commerce Platform Project"
                                    className='w-full h-[280px] sm:h-[350px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105'
                                />

                                <div className='absolute inset-0 bg-gradient-to-t from-[#07090A]/60 via-transparent to-transparent pointer-events-none'></div>

                                {/* Floating Badge */}
                                <div className='absolute bottom-5 left-5 bg-[#07090A]/85 backdrop-blur-xl border border-[#2A3539] px-5 py-3 rounded-xl flex items-center gap-3'>

                                    <FaCode className='text-[#B6FF3B] text-lg'/>

                                    <span className={`text-sm text-[#E9F1EC] font-bold ${mono}`}>
                                        E-Commerce Project
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Right Content */}
                    <div className='flex flex-col items-center md:items-start text-center md:text-left'>

                        <div className='flex items-center gap-3 mb-6'>

                            <span className='w-8 h-px bg-[#B6FF3B]'></span>

                            <p className={`text-[#8FA39A] text-sm tracking-[3px] uppercase ${mono}`}>
                                Featured Work
                            </p>

                        </div>

                        <h3 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] mb-6 ${display}`}>

                            E-Commerce
                            <span className='block mt-2 text-[#B6FF3B]'>
                                Platform.
                            </span>

                        </h3>

                        <p className='text-[#9DB0A7] text-base leading-8 max-w-[600px]'>

                            A modern E-Commerce Platform designed to deliver a smooth and engaging online shopping experience. It features a clean and responsive interface, product browsing, organized product categories, and an intuitive shopping experience. The project focuses on modern web design, responsive layouts, and creating user-friendly digital experiences.

                        </p>

                        {/* Technologies */}
                        <div className='flex flex-wrap justify-center md:justify-start gap-3 mt-7'>

                            <span className={`px-4 py-2 bg-[#B6FF3B]/10 border border-[#B6FF3B]/30 rounded-lg text-[#B6FF3B] text-xs hover:bg-[#B6FF3B]/20 hover:border-[#B6FF3B]/60 transition-all duration-300 cursor-default ${mono}`}>
                                React.js
                            </span>

                            <span className={`px-4 py-2 bg-[#3BE8FF]/10 border border-[#3BE8FF]/30 rounded-lg text-[#3BE8FF] text-xs hover:bg-[#3BE8FF]/20 hover:border-[#3BE8FF]/60 transition-all duration-300 cursor-default ${mono}`}>
                                Tailwind CSS
                            </span>

                            <span className={`px-4 py-2 bg-[#FF5C7A]/10 border border-[#FF5C7A]/30 rounded-lg text-[#FF5C7A] text-xs hover:bg-[#FF5C7A]/20 hover:border-[#FF5C7A]/60 transition-all duration-300 cursor-default ${mono}`}>
                                JavaScript
                            </span>

                        </div>

                        {/* Button */}
                        <button
                            type='button'
                            className={`group relative overflow-hidden mt-9 flex items-center gap-4 min-h-[56px] px-8 py-4 rounded-xl font-bold text-[#07090A] bg-[#B6FF3B] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(182,255,59,0.45)] ${mono}`}>

                            <span className='relative z-10 flex items-center gap-4'>
                                see_more
                                <FaArrowRight className='group-hover:translate-x-2 transition-transform duration-300'/>
                            </span>

                            <span aria-hidden='true' className='absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:translate-x-full transition-transform duration-700'></span>

                        </button>

                        {/* Project Number */}
                        <p className={`mt-10 text-[#8FA39A] text-xs tracking-[3px] uppercase ${mono}`}>
                            Project — 01 / Portfolio
                        </p>

                    </div>

                </div>

            </div>

        </section>

    )
}

export default Main

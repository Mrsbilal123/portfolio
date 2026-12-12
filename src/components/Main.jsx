
import React from 'react'
import myPic from '../Images/school.png'
import { FaArrowRight, FaCode } from 'react-icons/fa'

const Main = () => {

    return (

        <section className='relative w-full py-20 px-5 md:px-8 bg-[#0a0612] text-white overflow-hidden'>

            {/* Background Effects */}
            <div className='absolute top-20 left-0 w-96 h-96 bg-violet-600/15 blur-[130px] rounded-full pointer-events-none'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-600/15 blur-[130px] rounded-full pointer-events-none'></div>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/[0.04] blur-[150px] rounded-full pointer-events-none'></div>

            {/* Grid pattern overlay */}
            <div
                className='absolute inset-0 opacity-[0.03] pointer-events-none'
                style={{
                    backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px'
                }}
            ></div>


            <div className='relative max-w-[1350px] mx-auto'>

                {/* Section Heading */}

                <div className='text-center mb-16'>

                    <p className='text-violet-300/50 text-xs tracking-[5px] uppercase mb-4'>
                        My Recent Work
                    </p>

                    <h1 className='text-4xl md:text-5xl font-extrabold tracking-tight'>
                        Featured{' '}
                        <span className='bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent'>
                            Project.
                        </span>
                    </h1>

                    <div className='w-16 h-[3px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-6 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.6)]'></div>

                </div>


                {/* Project Grid */}

                <div className='grid md:grid-cols-2 gap-12 lg:gap-20 items-center'>


                    {/* Left Image */}

                    <div className='relative group'>

                        {/* Glow behind frame */}
                        <div className='absolute -inset-6 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl'></div>

                        {/* Rotated border frame */}
                        <div className='absolute -inset-3 border border-violet-400/20 rounded-3xl rotate-3 
                            transition-all duration-500 group-hover:rotate-1 group-hover:border-violet-400/40
                            shadow-[0_0_30px_rgba(168,85,247,0.15)]'></div>

                        <div className='relative bg-gradient-to-br from-[#150d24] to-[#0d0818] border border-violet-400/20 rounded-2xl p-3 overflow-hidden
                            shadow-[0_0_40px_rgba(168,85,247,0.1)]'>

                            {/* Inner glow */}
                            <div className='absolute inset-0 bg-gradient-to-br from-violet-500/[0.05] via-transparent to-fuchsia-500/[0.05] pointer-events-none'></div>

                            <img
                                src={myPic}
                                alt="School Management System Project"
                                className='relative w-full h-[280px] sm:h-[350px] md:h-[400px] object-cover rounded-xl 
                                    transition-transform duration-700 group-hover:scale-105'
                            />

                            {/* Floating badge */}
                            <div className='absolute bottom-6 left-6 bg-[#150d24]/90 backdrop-blur-xl border border-violet-400/30 
                                px-5 py-3 rounded-xl flex items-center gap-3
                                shadow-[0_0_25px_rgba(168,85,247,0.3)]'>

                                <FaCode className='text-violet-300 text-lg'/>

                                <span className='text-sm text-violet-100 font-medium'>
                                    C++ Project
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* Right Content */}

                    <div className='flex flex-col items-center md:items-start text-center md:text-left'>

                        <div className='flex items-center gap-3 mb-6'>

                            <span className='w-8 h-[1px] bg-gradient-to-r from-violet-500 to-fuchsia-500'></span>

                            <p className='text-violet-300/60 text-sm tracking-[4px] uppercase'>
                                Featured Work
                            </p>

                        </div>


                        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6'>

                            School Management
                            <span className='block mt-2 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent'>
                                System.
                            </span>

                        </h2>


                        <p className='text-violet-200/50 text-sm sm:text-base leading-8 max-w-[600px]'>

                            Developed a School Management System using C++ to simplify and organize school-related management tasks. This project demonstrates my understanding of object-oriented programming, problem-solving, and programming fundamentals. It is designed to make school management more efficient by organizing important information and reducing manual work.

                        </p>


                        {/* Technologies */}

                        <div className='flex flex-wrap justify-center md:justify-start gap-3 mt-7'>

                            <span className='px-4 py-2 bg-violet-500/10 border border-violet-400/30 rounded-lg 
                                text-violet-200 text-xs tracking-wider
                                hover:bg-violet-500/20 hover:border-violet-400/50 hover:text-white
                                transition-all duration-300 cursor-default'>
                                C++
                            </span>

                            <span className='px-4 py-2 bg-fuchsia-500/10 border border-fuchsia-400/30 rounded-lg 
                                text-fuchsia-200 text-xs tracking-wider
                                hover:bg-fuchsia-500/20 hover:border-fuchsia-400/50 hover:text-white
                                transition-all duration-300 cursor-default'>
                                OOP
                            </span>

                            <span className='px-4 py-2 bg-cyan-500/10 border border-cyan-400/30 rounded-lg 
                                text-cyan-200 text-xs tracking-wider
                                hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:text-white
                                transition-all duration-300 cursor-default'>
                                Problem Solving
                            </span>

                        </div>


                        {/* Button */}

                        <button className='group relative overflow-hidden mt-9 flex items-center gap-4 
                            px-8 py-4 rounded-xl font-semibold text-white
                            bg-gradient-to-r from-violet-600 to-fuchsia-600
                            hover:from-violet-500 hover:to-fuchsia-500
                            transition-all duration-300 hover:-translate-y-1
                            shadow-[0_0_25px_rgba(168,85,247,0.4)]
                            hover:shadow-[0_0_40px_rgba(168,85,247,0.6)]
                            border border-violet-400/30'>

                            <span className='relative z-10 flex items-center gap-4'>
                                See More
                                <FaArrowRight className='group-hover:translate-x-2 transition-transform duration-300'/>
                            </span>

                            {/* Shine sweep */}
                            <span className='absolute inset-0 -translate-x-full 
                                bg-gradient-to-r from-transparent via-white/25 to-transparent 
                                group-hover:translate-x-full transition-transform duration-700'></span>

                        </button>


                        {/* Project Number */}

                        <p className='mt-10 text-violet-300/40 text-xs tracking-[4px] uppercase'>
                            Project — 01 / Portfolio
                        </p>

                    </div>

                </div>

            </div>

        </section>

    )
}

export default Main

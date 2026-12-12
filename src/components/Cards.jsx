import React from 'react'
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaCode,
  FaPalette,
  FaBrain,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaCss3Alt,
  FaHtml5,
  FaJs
} from 'react-icons/fa'

import {
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiCplusplus,
  SiFigma
} from 'react-icons/si'

const Cards = () => {

  const projects = [
    {
      id: 1,
      title: 'School Management System',
      description:
        'A management system built with C++ to organize student records, attendance, and grading. Demonstrates OOP fundamentals and problem-solving skills.',
      icon: FaCode,
      tech: [SiCplusplus, FaDatabase],
      techNames: ['C++', 'OOP'],
      category: 'Software',
      live: '#',
      github: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'MERN E-Commerce Platform',
      description:
        'A full-stack shopping platform featuring authentication, cart management, and a responsive shopping experience using the MERN stack.',
      icon: FaReact,
      tech: [FaReact, FaNodeJs, SiMongodb, SiExpress],
      techNames: ['React', 'Node', 'MongoDB', 'Express'],
      category: 'Web Application',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 3,
      title: 'Graphic Design Portfolio',
      description:
        'A collection of brand identities, social media creatives, and logo designs focused on creativity and visual storytelling.',
      icon: FaPalette,
      tech: [SiFigma, FaCss3Alt],
      techNames: ['Figma', 'CSS'],
      category: 'Graphic Design',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'AI Chat Assistant',
      description:
        'An AI-powered chatbot interface exploring natural language processing concepts with a clean and user-friendly interface.',
      icon: FaBrain,
      tech: [FaJs, SiTailwindcss, FaBrain],
      techNames: ['JavaScript', 'Tailwind', 'AI'],
      category: 'Artificial Intelligence',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description:
        'A personal portfolio designed and developed using React and Tailwind CSS with a modern responsive layout and premium dark appearance.',
      icon: FaCode,
      tech: [FaReact, SiTailwindcss, FaHtml5],
      techNames: ['React', 'Tailwind', 'HTML'],
      category: 'Web Development',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Weather Dashboard',
      description:
        'A responsive weather application featuring location search and real-time weather information using a public API.',
      icon: FaJs,
      tech: [FaJs, FaCss3Alt, FaHtml5],
      techNames: ['JavaScript', 'CSS', 'HTML'],
      category: 'Web Application',
      live: '#',
      github: '#',
      featured: false,
    },
  ]

  // Multi-color accent rotation for cards
  const cardAccents = [
    { from: 'from-violet-500', to: 'to-fuchsia-500', glow: 'rgba(168,85,247,0.35)', text: 'text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-400/30' },
    { from: 'from-fuchsia-500', to: 'to-pink-500', glow: 'rgba(236,72,153,0.35)', text: 'text-fuchsia-300', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-400/30' },
    { from: 'from-cyan-500', to: 'to-blue-500', glow: 'rgba(6,182,212,0.35)', text: 'text-cyan-300', bg: 'bg-cyan-500/10', border: 'border-cyan-400/30' },
  ]

  return (

    <section className='relative w-full bg-[#0a0612] text-white px-4 py-20 overflow-hidden'>

      {/* Background Effects */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-violet-600/15 blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/15 blur-[130px] rounded-full pointer-events-none'></div>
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


      <div className='relative max-w-[1240px] mx-auto'>

        {/* Section Heading */}

        <div className='text-center max-w-2xl mx-auto'>

          <p className='text-xs font-bold uppercase tracking-[5px] text-violet-300/50 mb-5'>
            Portfolio / Selected Work
          </p>

          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight'>
            Featured Projects
            <span className='block mt-2 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent'>
              Things I've Built.
            </span>
          </h1>

          <div className='w-16 h-[3px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-6 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.6)]'></div>

          <p className='text-violet-200/50 mt-6 leading-relaxed'>
            A collection of projects showcasing my journey in
            development, programming, and creative design.
            Every project represents an opportunity to learn and build.
          </p>

        </div>


        {/* Projects Grid */}

        <div className='mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>

          {projects.map((project, index) => {

            const Icon = project.icon
            const accent = cardAccents[index % 3]

            return (

              <div
                key={project.id}
                className='group relative flex flex-col rounded-2xl p-6 
                  bg-gradient-to-br from-[#150d24] to-[#0d0818]
                  border border-violet-400/15
                  transition-all duration-300 
                  hover:-translate-y-2 hover:border-violet-400/40
                  hover:shadow-[0_10px_40px_rgba(168,85,247,0.2)]'
              >

                {/* Hover glow behind card */}
                <div
                  className='absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10'
                  style={{ boxShadow: `0 0 40px ${accent.glow}` }}
                ></div>


                {/* Top Row */}

                <div className='flex items-center justify-between mb-8'>

                  <div className='relative'>
                    {/* Icon glow */}
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${accent.from} ${accent.to} blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    <div className={`relative w-12 h-12 flex items-center justify-center rounded-xl 
                      bg-gradient-to-br ${accent.from} ${accent.to} text-white
                      group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
                      <Icon size={22} />
                    </div>
                  </div>

                  {project.featured && (
                    <span className={`text-[10px] uppercase tracking-widest text-white 
                      border ${accent.border} ${accent.bg} px-3 py-1 rounded-full
                      shadow-[0_0_15px_rgba(168,85,247,0.3)]`}>
                      Featured
                    </span>
                  )}

                  {!project.featured && (
                    <span className={`text-xs font-mono ${accent.text} opacity-40 group-hover:opacity-100 transition-opacity`}>
                      0{project.id}
                    </span>
                  )}

                </div>


                {/* Category */}

                <p className={`text-xs uppercase tracking-[2px] ${accent.text} opacity-60 font-semibold mb-3`}>
                  {project.category}
                </p>


                {/* Project Title */}

                <h3 className='text-xl font-bold text-white mb-4 group-hover:text-violet-200 transition-colors'>
                  {project.title}
                </h3>


                {/* Description */}

                <p className='text-sm text-violet-200/50 leading-7 mb-7 flex-grow'>
                  {project.description}
                </p>


                {/* Technologies */}

                <div className='flex flex-wrap items-center gap-2 mb-6'>

                  {project.tech.map((TechIcon, i) => (

                    <div
                      key={i}
                      title={project.techNames[i]}
                      className='flex items-center gap-2 px-3 py-2 rounded-lg 
                        bg-violet-500/[0.06] border border-violet-400/20 
                        text-violet-200/70
                        hover:bg-violet-500/15 hover:border-violet-400/50 hover:text-white
                        transition-all duration-300'
                    >
                      <TechIcon size={14} />

                      <span className='text-xs'>
                        {project.techNames[i]}
                      </span>

                    </div>

                  ))}

                </div>


                {/* Action Links */}

                <div className='flex items-center justify-between border-t border-violet-400/15 pt-5'>

                  <a
                    href={project.github}
                    aria-label={`View ${project.title} source code`}
                    className='flex items-center gap-2 text-sm text-violet-300/60 hover:text-white transition-colors group/gh'
                  >
                    <FaGithub size={16} className='group-hover/gh:scale-110 transition-transform' />
                    Source Code
                  </a>

                  <a
                    href={project.live}
                    aria-label={`View ${project.title} live`}
                    className={`flex items-center gap-2 text-sm font-semibold ${accent.text} hover:text-white transition-colors`}
                  >
                    View Project
                    <FaArrowRight
                      size={13}
                      className='group-hover:translate-x-1 transition-transform'
                    />
                  </a>

                </div>

              </div>

            )

          })}

        </div>


        {/* Bottom CTA */}

        <div className='relative mt-16 text-center rounded-2xl p-8 md:p-12 overflow-hidden
          bg-gradient-to-br from-[#150d24] to-[#0d0818]
          border border-violet-400/20
          shadow-[0_0_60px_rgba(168,85,247,0.1)]'>

          {/* CTA inner glows */}
          <div className='absolute -top-20 -right-20 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl pointer-events-none'></div>
          <div className='absolute -bottom-20 -left-20 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-3xl pointer-events-none'></div>

          <div className='relative'>

            <p className='text-xs uppercase tracking-[4px] text-violet-300/50 mb-4'>
              Have an Idea?
            </p>

            <h2 className='text-2xl md:text-3xl font-bold mb-4'>
              Let's Build{' '}
              <span className='bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent'>
                Something Great.
              </span>
            </h2>

            <p className='text-violet-200/50 text-sm max-w-xl mx-auto mb-8'>
              Have a project in mind? Let's discuss your ideas
              and turn them into something meaningful.
            </p>

            <a
              href='/contact'
              className='group relative overflow-hidden inline-flex items-center gap-3 
                px-7 py-3 rounded-lg font-bold text-white
                bg-gradient-to-r from-violet-600 to-fuchsia-600
                hover:from-violet-500 hover:to-fuchsia-500
                transition-all duration-300 active:scale-95
                shadow-[0_0_25px_rgba(168,85,247,0.4)]
                hover:shadow-[0_0_40px_rgba(168,85,247,0.6)]
                border border-violet-400/30'
            >
              <span className='relative z-10 flex items-center gap-3'>
                Let's Talk
                <FaExternalLinkAlt size={12} className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
              </span>

              {/* Shine sweep */}
              <span className='absolute inset-0 -translate-x-full 
                bg-gradient-to-r from-transparent via-white/25 to-transparent 
                group-hover:translate-x-full transition-transform duration-700'></span>

            </a>

          </div>

        </div>

      </div>

    </section>

  )
}

export default Cards
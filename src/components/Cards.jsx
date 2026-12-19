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

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"
const display = "font-['Syne',sans-serif]"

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

  // Accent rotation: lime, cyan, pink (full class names so Tailwind can see them)
  const cardAccents = [
    {
      solid: 'bg-[#B6FF3B]',
      glow: 'rgba(182,255,59,0.22)',
      text: 'text-[#B6FF3B]',
      bg: 'bg-[#B6FF3B]/10',
      border: 'border-[#B6FF3B]/30',
      hoverBorder: 'hover:border-[#B6FF3B]/50',
      chipHover: 'hover:border-[#B6FF3B]/50',
    },
    {
      solid: 'bg-[#3BE8FF]',
      glow: 'rgba(59,232,255,0.22)',
      text: 'text-[#3BE8FF]',
      bg: 'bg-[#3BE8FF]/10',
      border: 'border-[#3BE8FF]/30',
      hoverBorder: 'hover:border-[#3BE8FF]/50',
      chipHover: 'hover:border-[#3BE8FF]/50',
    },
    {
      solid: 'bg-[#FF5C7A]',
      glow: 'rgba(255,92,122,0.22)',
      text: 'text-[#FF5C7A]',
      bg: 'bg-[#FF5C7A]/10',
      border: 'border-[#FF5C7A]/30',
      hoverBorder: 'hover:border-[#FF5C7A]/50',
      chipHover: 'hover:border-[#FF5C7A]/50',
    },
  ]

  return (

    <section className='relative w-full bg-[#07090A] text-[#E9F1EC] px-4 md:px-8 py-20 overflow-hidden'>

      {/* Background Effects */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-[#B6FF3B]/[0.08] blur-[130px] rounded-full pointer-events-none'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-[#3BE8FF]/[0.08] blur-[130px] rounded-full pointer-events-none'></div>

      {/* Grid pattern overlay */}
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 20%, #000 20%, transparent 70%)',
          maskImage: 'radial-gradient(ellipse at 50% 20%, #000 20%, transparent 70%)'
        }}
      ></div>


      <div className='relative max-w-[1240px] mx-auto'>

        {/* Section Heading */}

        <div className='max-w-2xl mx-auto md:mx-0 text-center md:text-left'>

          <p className={`text-sm font-bold text-[#B6FF3B] mb-5 ${mono}`}>
            03 / selected work
          </p>

          <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.05] ${display}`}>
            Featured Projects
            <span className='block mt-2 text-[#B6FF3B]'>
              Things I've Built.
            </span>
          </h1>

          <p className='text-[#9DB0A7] mt-6 leading-relaxed'>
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
                className={`group relative flex flex-col rounded-3xl p-6
                  bg-[#0E1214]
                  border border-[#1D2528]
                  transition-all duration-300
                  hover:-translate-y-2 ${accent.hoverBorder}`}
              >

                {/* Hover glow behind card */}
                <div
                  aria-hidden='true'
                  className='absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10'
                  style={{ boxShadow: `0 0 40px ${accent.glow}` }}
                ></div>


                {/* Top Row */}

                <div className='flex items-center justify-between mb-8'>

                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl
                    ${accent.solid} text-[#07090A]
                    group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
                    <Icon size={22} />
                  </div>

                  {project.featured ? (
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${accent.text}
                      border ${accent.border} ${accent.bg} px-3 py-1 rounded-md ${mono}`}>
                      Featured
                    </span>
                  ) : (
                    <span className={`text-xs text-[#8FA39A] ${mono}`}>
                      0{project.id}
                    </span>
                  )}

                </div>


                {/* Category */}

                <p className={`text-xs uppercase tracking-[2px] ${accent.text} font-bold mb-3 ${mono}`}>
                  {project.category}
                </p>


                {/* Project Title */}

                <h3 className={`text-2xl font-extrabold tracking-[-0.03em] text-[#E9F1EC] mb-4 ${display}`}>
                  {project.title}
                </h3>


                {/* Description */}

                <p className='text-sm text-[#9DB0A7] leading-7 mb-7 flex-grow'>
                  {project.description}
                </p>


                {/* Technologies */}

                <div className='flex flex-wrap items-center gap-2 mb-6'>

                  {project.tech.map((TechIcon, i) => (

                    <div
                      key={i}
                      title={project.techNames[i]}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg
                        bg-white/[0.03] border border-[#2A3539]
                        text-[#E9F1EC]/80 ${accent.chipHover}
                        hover:text-white transition-all duration-300`}
                    >
                      <TechIcon size={14} />

                      <span className={`text-xs ${mono}`}>
                        {project.techNames[i]}
                      </span>

                    </div>

                  ))}

                </div>


                {/* Action Links */}

                <div className='flex items-center justify-between border-t border-[#1D2528] pt-5'>

                  <a
                    href={project.github}
                    aria-label={`View ${project.title} source code`}
                    className={`inline-flex items-center gap-2 min-h-[44px] text-sm text-[#8FA39A] hover:text-white transition-colors group/gh ${mono}`}
                  >
                    <FaGithub size={16} className='group-hover/gh:scale-110 transition-transform' />
                    source
                  </a>

                  <a
                    href={project.live}
                    aria-label={`View ${project.title} live`}
                    className={`inline-flex items-center gap-2 min-h-[44px] text-sm font-bold ${accent.text} hover:text-white transition-colors ${mono}`}
                  >
                    view_project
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

        <div className='relative mt-16 text-center rounded-3xl p-8 md:p-14 overflow-hidden
          bg-[#0E1214] border border-[#1D2528]'>

          {/* CTA inner glows */}
          <div className='absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#B6FF3B]/[0.14] rounded-full blur-3xl pointer-events-none'></div>

          <div className='relative'>

            <p className={`text-xs uppercase tracking-[3px] text-[#8FA39A] mb-4 ${mono}`}>
              {'// have an idea?'}
            </p>

            <h2 className={`text-3xl md:text-4xl font-extrabold tracking-[-0.035em] mb-4 ${display}`}>
              Let's Build{' '}
              <span className='text-[#B6FF3B]'>
                Something Great.
              </span>
            </h2>

            <p className='text-[#9DB0A7] text-sm max-w-xl mx-auto mb-8'>
              Have a project in mind? Let's discuss your ideas
              and turn them into something meaningful.
            </p>

            <a
              href='/contact'
              className={`group relative overflow-hidden inline-flex items-center gap-3
                min-h-[52px] px-8 py-3 rounded-xl font-bold text-[#07090A]
                bg-[#B6FF3B]
                transition-all duration-300 active:scale-95
                hover:shadow-[0_0_35px_rgba(182,255,59,0.45)] ${mono}`}
            >
              <span className='relative z-10 flex items-center gap-3'>
                lets_talk()
                <FaExternalLinkAlt size={12} className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
              </span>

              {/* Shine sweep */}
              <span aria-hidden='true' className='absolute inset-0 -translate-x-full
                bg-gradient-to-r from-transparent via-white/40 to-transparent
                group-hover:translate-x-full transition-transform duration-700'></span>

            </a>

          </div>

        </div>

      </div>

    </section>

  )
}

export default Cards
import React from 'react'

import {
  FaGraduationCap,
  FaLaptopCode,
  FaPalette,
  FaAward,
  FaDownload,
  FaRocket,
  FaBrain,
  FaCode,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaArrowRight,
  FaShieldAlt
} from 'react-icons/fa'

import {
  SiTailwindcss,
  SiCplusplus,
  SiMongodb,
  SiExpress
} from 'react-icons/si'

// Fonts: JetBrains Mono + Syne must be added in index.html
const mono = "font-['JetBrains_Mono',monospace]"
const display = "font-['Syne',sans-serif]"

const About = () => {

  const skills = [
    { name: 'MERN Stack', level: '90%' },
    { name: 'Graphic Designing', level: '85%' },
    { name: 'C++', level: '80%' },
    { name: 'Frontend Development', level: '88%' },
  ]

  const experience = [
    {
      role: 'Graphic Designer',
      duration: '2 Years',
      desc: 'Creating clean, creative and visually engaging designs with attention to detail.'
    },
    {
      role: 'MERN Stack Developer',
      duration: 'Project Based',
      desc: 'Building responsive websites and interactive web applications.'
    },
    {
      role: 'Computer Science Student',
      duration: 'Current',
      desc: 'Exploring programming, modern technologies, artificial intelligence and cybersecurity.'
    },
  ]

  const stats = [
    { icon: FaLaptopCode, label: 'Projects Built', value: '1' },
    { icon: FaPalette, label: 'Design Experience', value: '2+ Yrs' },
    { icon: FaGraduationCap, label: 'CS Student', value: 'Current' },
    { icon: FaAward, label: 'Dedication', value: '100%' },
  ]

  const technologies = [
    { icon: FaReact, name: 'React' },
    { icon: FaNodeJs, name: 'Node.js' },
    { icon: SiExpress, name: 'Express' },
    { icon: SiMongodb, name: 'MongoDB' },
    { icon: SiTailwindcss, name: 'Tailwind CSS' },
    { icon: SiCplusplus, name: 'C++' },
    { icon: FaDatabase, name: 'Databases' },
    { icon: FaGitAlt, name: 'Git' },
    { icon: FaBrain, name: 'AI / ML' },
    { icon: FaCode, name: 'JavaScript' },
    { icon: FaShieldAlt, name: 'Cybersecurity' },
  ]

  const services = [
    {
      icon: FaLaptopCode,
      number: '01',
      title: 'Web Development',
      desc: 'Building responsive, modern and interactive web applications using the MERN Stack and modern frontend technologies.'
    },
    {
      icon: FaPalette,
      number: '02',
      title: 'Graphic Design',
      desc: 'Creating professional visuals, creative layouts and attractive designs with a focus on simplicity and detail.'
    },
    {
      icon: FaBrain,
      number: '03',
      title: 'AI Exploration',
      desc: 'Exploring artificial intelligence, machine learning and modern technologies to solve real-world problems.'
    },
    {
      icon: FaShieldAlt,
      number: '04',
      title: 'Cybersecurity',
      desc: 'Learning to think like an attacker so the apps I build are safer: secure login, input validation and common web vulnerabilities.'
    },
  ]

  // Accent rotation: lime, cyan, pink (full class names so Tailwind can see them)
  const accents = [
    { solid: 'bg-[#B6FF3B]', text: 'text-[#B6FF3B]', outline: '#B6FF3B', hover: 'hover:border-[#B6FF3B]/50', line: 'bg-[#B6FF3B]' },
    { solid: 'bg-[#3BE8FF]', text: 'text-[#3BE8FF]', outline: '#3BE8FF', hover: 'hover:border-[#3BE8FF]/50', line: 'bg-[#3BE8FF]' },
    { solid: 'bg-[#FF5C7A]', text: 'text-[#FF5C7A]', outline: '#FF5C7A', hover: 'hover:border-[#FF5C7A]/50', line: 'bg-[#FF5C7A]' },
  ]

  const card = 'relative overflow-hidden bg-[#0E1214] border border-[#1D2528] rounded-3xl'

  return (

    <>

      <main className="relative bg-[#07090A] min-h-screen text-[#E9F1EC] overflow-hidden">

        {/* Background Effects */}

        <div className="absolute top-20 -left-20 w-96 h-96 bg-[#B6FF3B]/[0.09] blur-[130px] rounded-full pointer-events-none"></div>

        <div className="absolute top-[35%] -right-20 w-96 h-96 bg-[#3BE8FF]/[0.09] blur-[130px] rounded-full pointer-events-none"></div>

        {/* Grid Pattern */}

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 12%, #000 20%, transparent 65%)',
            maskImage: 'radial-gradient(ellipse at 50% 12%, #000 20%, transparent 65%)'
          }}
        ></div>


        <div className="relative max-w-[1240px] mx-auto px-5 sm:px-8 py-16 md:py-24">

          {/* Hero Heading */}

          <section className="text-center md:text-left max-w-3xl mx-auto md:mx-0 mb-16">

            <span className={`text-sm font-bold text-[#B6FF3B] ${mono}`}>
              about / discover_my_journey
            </span>

            <h1 className={`text-5xl sm:text-6xl md:text-7xl font-extrabold mt-5 tracking-[-0.04em] leading-[1.02] ${display}`}>

              About

              <span className="text-[#B6FF3B]">
                {' '}Me.
              </span>

            </h1>

            <p className="text-[#9DB0A7] leading-8 mt-6 text-base">
              A passionate developer and creative thinker who loves transforming
              ideas into meaningful digital experiences.
            </p>

          </section>


          {/* Skills & Experience */}

          <section className="grid md:grid-cols-2 gap-6">

            {/* Skills */}

            <div className={`${card} p-6 sm:p-8 hover:border-[#B6FF3B]/40 transition duration-300`}>

              <div className="flex items-center gap-4 mb-8">

                <div className="w-12 h-12 rounded-xl bg-[#B6FF3B] text-[#07090A] flex items-center justify-center">
                  <FaCode size={21} />
                </div>

                <div>

                  <p className={`text-xs text-[#8FA39A] ${mono}`}>
                    {'// my_expertise'}
                  </p>

                  <h2 className={`text-2xl font-extrabold tracking-[-0.03em] mt-1 ${display}`}>
                    My Skills
                  </h2>

                </div>

              </div>

              <div className="space-y-7">

                {skills.map((skill) => (

                  <div key={skill.name}>

                    <div className="flex justify-between items-center mb-3">

                      <span className="text-sm text-[#E9F1EC] font-medium">
                        {skill.name}
                      </span>

                      <span className={`text-sm text-[#B6FF3B] font-bold ${mono}`}>
                        {skill.level}
                      </span>

                    </div>

                    <div
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={parseInt(skill.level, 10)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="w-full h-[8px] bg-white/10 rounded-full overflow-hidden"
                    >

                      <div
                        className="h-full bg-gradient-to-r from-[#B6FF3B] to-[#3BE8FF] rounded-full shadow-[0_0_12px_rgba(182,255,59,0.4)]"
                        style={{ width: skill.level }}
                      ></div>

                    </div>

                  </div>

                ))}

              </div>

            </div>


            {/* Experience */}

            <div className={`${card} p-6 sm:p-8 hover:border-[#3BE8FF]/40 transition duration-300`}>

              <div className="flex items-center gap-4 mb-8">

                <div className="w-12 h-12 rounded-xl bg-[#3BE8FF] text-[#07090A] flex items-center justify-center">
                  <FaAward size={21} />
                </div>

                <div>

                  <p className={`text-xs text-[#8FA39A] ${mono}`}>
                    {'// my_journey'}
                  </p>

                  <h2 className={`text-2xl font-extrabold tracking-[-0.03em] mt-1 ${display}`}>
                    Experience
                  </h2>

                </div>

              </div>

              <div className="border-l border-[#2A3539] ml-2 pl-6 space-y-8">

                {experience.map((exp) => (

                  <div key={exp.role} className="relative">

                    <span className="absolute -left-[31px] top-1.5 w-3 h-3 bg-[#3BE8FF] rounded-full ring-4 ring-[#0E1214] shadow-[0_0_12px_rgba(59,232,255,0.6)]"></span>

                    <div className="flex flex-wrap items-center gap-3">

                      <h3 className={`font-extrabold text-lg tracking-[-0.02em] text-[#E9F1EC] ${display}`}>
                        {exp.role}
                      </h3>

                      <span className={`text-[11px] uppercase tracking-wider border border-[#3BE8FF]/30 text-[#3BE8FF] px-3 py-1 rounded-md bg-[#3BE8FF]/10 ${mono}`}>
                        {exp.duration}
                      </span>

                    </div>

                    <p className="text-sm text-[#9DB0A7] leading-6 mt-2">
                      {exp.desc}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </section>


          {/* About Me */}

          <section className="mt-16">

            <div className={`${card} p-7 sm:p-10`}>

              <div className="absolute -top-10 right-0 w-64 h-64 bg-[#B6FF3B]/[0.10] blur-[100px] rounded-full pointer-events-none"></div>

              <div className="relative">

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">

                  <div className="w-12 h-12 rounded-xl bg-[#FF5C7A] text-[#07090A] flex items-center justify-center">
                    <FaRocket size={21} />
                  </div>

                  <div>

                    <p className={`text-xs text-[#8FA39A] ${mono}`}>
                      {'// a_little_introduction'}
                    </p>

                    <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] mt-1 ${display}`}>
                      A Little About Me
                    </h2>

                  </div>

                </div>

                <p className="text-[#9DB0A7] leading-8 text-base">

                  I'm a passionate developer and creative thinker who enjoys
                  building modern digital experiences. With experience in graphic
                  design and a growing foundation in MERN Stack development, I
                  combine creativity with technology to create beautiful and
                  functional products. I enjoy learning new skills, exploring
                  innovative ideas, including AI and cybersecurity, and improving
                  myself through practical projects.

                </p>


                {/* Stats */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

                  {stats.map((stat, i) => {

                    const Icon = stat.icon
                    const a = accents[i % 3]

                    return (

                      <div
                        key={stat.label}
                        className={`group bg-[#0B0F11] border border-[#1D2528] rounded-2xl p-5 text-center ${a.hover} hover:-translate-y-1 transition duration-300`}
                      >

                        <Icon aria-hidden="true" className={`mx-auto ${a.text} text-xl mb-3 group-hover:scale-110 transition`} />

                        <p className={`text-2xl font-bold ${mono}`}>
                          {stat.value}
                        </p>

                        <p className={`text-[11px] text-[#8FA39A] uppercase tracking-wider mt-2 ${mono}`}>
                          {stat.label}
                        </p>

                      </div>

                    )

                  })}

                </div>

              </div>

            </div>

          </section>


          {/* Tech Stack */}

          <section className="mt-20">

            <div className="text-center md:text-left mb-10">

              <span className={`text-sm font-bold text-[#B6FF3B] ${mono}`}>
                tools_i_use
              </span>

              <h2 className={`text-4xl sm:text-5xl font-extrabold mt-3 tracking-[-0.035em] ${display}`}>

                My Tech

                <span className="text-[#B6FF3B]">
                  {' '}Stack.
                </span>

              </h2>

              <p className="text-sm text-[#9DB0A7] mt-4">
                Technologies and tools I work with.
              </p>

            </div>


            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">

              {technologies.map((tech, i) => {

                const Icon = tech.icon
                const a = accents[i % 3]

                return (

                  <div
                    key={tech.name}
                    className={`group bg-[#0E1214] border border-[#1D2528] rounded-2xl p-6 flex flex-col items-center justify-center gap-4 ${a.hover} hover:-translate-y-2 transition duration-300`}
                  >

                    <Icon aria-hidden="true" className={`text-3xl ${a.text} group-hover:scale-110 transition duration-300`} />

                    <p className={`text-xs font-medium text-[#E9F1EC]/80 group-hover:text-white transition text-center ${mono}`}>
                      {tech.name}
                    </p>

                  </div>

                )

              })}

            </div>

          </section>


          {/* What I Do */}

          <section className="mt-20">

            <div className="text-center md:text-left mb-10">

              <span className={`text-sm font-bold text-[#B6FF3B] ${mono}`}>
                what_i_can_offer
              </span>

              <h2 className={`text-4xl sm:text-5xl font-extrabold mt-3 tracking-[-0.035em] ${display}`}>

                What I

                <span className="text-[#B6FF3B]">
                  {' '}Do.
                </span>

              </h2>

              <p className="text-sm text-[#9DB0A7] mt-4">
                Services and areas I work in.
              </p>

            </div>


            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

              {services.map((service, i) => {

                const Icon = service.icon
                const a = accents[i % 3]

                return (

                  <div
                    key={service.title}
                    className={`group ${card} p-7 ${a.hover} hover:-translate-y-2 transition duration-300`}
                  >

                    <div className="relative">

                      <div className="flex justify-between items-center mb-8">

                        <div className={`w-12 h-12 ${a.solid} text-[#07090A] rounded-xl flex items-center justify-center`}>
                          <Icon size={22} />
                        </div>

                        <span
                          aria-hidden="true"
                          className={`text-4xl font-extrabold text-transparent ${display}`}
                          style={{ WebkitTextStroke: `1.5px ${a.outline}` }}
                        >
                          {service.number}
                        </span>

                      </div>

                      <h3 className={`text-xl font-extrabold tracking-[-0.02em] mb-3 ${display}`}>
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#9DB0A7] leading-7">
                        {service.desc}
                      </p>

                      <div className={`w-10 h-[2px] ${a.line} mt-7 group-hover:w-full transition-all duration-500`}></div>

                    </div>

                  </div>

                )

              })}

            </div>

          </section>


          {/* CTA */}

          <section className="mt-20">

            <div className={`${card} p-8 sm:p-14 text-center`}>

              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-60 bg-[#B6FF3B]/[0.14] blur-[90px] rounded-full pointer-events-none"></div>

              <div className="relative">

                <div className="w-14 h-14 flex items-center justify-center bg-[#B6FF3B] text-[#07090A] rounded-2xl mx-auto mb-6">
                  <FaRocket size={22} />
                </div>

                <span className={`text-xs text-[#8FA39A] ${mono}`}>
                  {'// have an idea?'}
                </span>

                <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold mt-5 tracking-[-0.035em] ${display}`}>

                  Let's Build Something

                  <span className="block mt-2 text-[#B6FF3B]">
                    Amazing.
                  </span>

                </h2>

                <p className="text-[#9DB0A7] max-w-xl mx-auto mt-5 leading-7 text-base">
                  Have a project in mind or want to collaborate?
                  Let's discuss your ideas and create something meaningful.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

                  <a
                    href="/contact"
                    className={`group inline-flex items-center justify-center gap-3 bg-[#B6FF3B] text-[#07090A] min-h-[52px] px-8 py-4 rounded-xl font-bold text-sm hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(182,255,59,0.45)] transition duration-300 ${mono}`}
                  >

                    get_in_touch()

                    <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />

                  </a>

                  <a
                    href="/cv.pdf"
                    download
                    className={`inline-flex items-center justify-center gap-3 border border-[#2A3539] bg-white/[0.03] text-[#E9F1EC] min-h-[52px] px-8 py-4 rounded-xl font-bold text-sm hover:border-[#B6FF3B]/60 transition duration-300 ${mono}`}
                  >

                    <FaDownload />

                    download_cv

                  </a>

                </div>

              </div>

            </div>

          </section>

        </div>

      </main>

    </>

  )
}

export default About
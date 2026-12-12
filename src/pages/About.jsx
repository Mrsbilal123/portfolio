
import React from 'react'
import Navbar from '../components/Navbar'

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
  FaArrowRight
} from 'react-icons/fa'

import {
  SiTailwindcss,
  SiCplusplus,
  SiMongodb,
  SiExpress
} from 'react-icons/si'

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
      desc: 'Exploring programming, modern technologies and artificial intelligence.'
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
  ]

  return (

    <>

      <Navbar />

      <main className="relative bg-[#0a0612] min-h-screen text-white overflow-hidden">

        {/* Background Effects */}

        <div className="absolute top-20 left-0 w-96 h-96 bg-violet-600/15 blur-[130px] rounded-full pointer-events-none"></div>

        <div className="absolute top-[35%] right-0 w-96 h-96 bg-fuchsia-600/15 blur-[130px] rounded-full pointer-events-none"></div>

        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500/[0.05] blur-[140px] rounded-full pointer-events-none"></div>

        {/* Grid Pattern */}

        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        ></div>


        <div className="relative max-w-[1240px] mx-auto px-5 sm:px-8 py-16 md:py-24">

          {/* Hero Heading */}

          <section className="text-center max-w-3xl mx-auto mb-16">

            <span className="text-xs uppercase tracking-[5px] text-violet-300/50">
              Discover My Journey
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-5 tracking-tight">

              About

              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                {' '}Me.
              </span>

            </h1>

            <div className="w-16 h-[3px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-6 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.6)]"></div>

            <p className="text-violet-200/50 leading-8 mt-6 text-sm sm:text-base">
              A passionate developer and creative thinker who loves transforming
              ideas into meaningful digital experiences.
            </p>

          </section>


          {/* Skills & Experience */}

          <section className="grid md:grid-cols-2 gap-6">

            {/* Skills */}

            <div className="relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-6 sm:p-8 hover:border-violet-400/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] transition duration-300">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                  <FaCode size={21} />
                </div>

                <div>

                  <p className="text-xs text-violet-300/50 uppercase tracking-widest">
                    My Expertise
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    My Skills
                  </h2>

                </div>

              </div>

              <div className="space-y-7">

                {skills.map((skill) => (

                  <div key={skill.name}>

                    <div className="flex justify-between items-center mb-3">

                      <span className="text-sm text-violet-100/80 font-medium">
                        {skill.name}
                      </span>

                      <span className="text-sm text-violet-300">
                        {skill.level}
                      </span>

                    </div>

                    <div className="w-full h-[6px] bg-white/10 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-400 rounded-full shadow-[0_0_12px_rgba(168,85,247,0.5)]"
                        style={{ width: skill.level }}
                      ></div>

                    </div>

                  </div>

                ))}

              </div>

            </div>


            {/* Experience */}

            <div className="relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-6 sm:p-8 hover:border-fuchsia-400/40 hover:shadow-[0_0_30px_rgba(217,70,239,0.1)] transition duration-300">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(217,70,239,0.25)]">
                  <FaAward size={21} />
                </div>

                <div>

                  <p className="text-xs text-violet-300/50 uppercase tracking-widest">
                    My Journey
                  </p>

                  <h2 className="text-2xl font-bold mt-1">
                    Experience
                  </h2>

                </div>

              </div>

              <div className="border-l border-violet-400/30 ml-2 pl-6 space-y-8">

                {experience.map((exp) => (

                  <div key={exp.role} className="relative">

                    <span className="absolute -left-[30px] top-1 w-3 h-3 bg-fuchsia-400 rounded-full ring-4 ring-[#180e29] shadow-[0_0_12px_rgba(217,70,239,0.7)]"></span>

                    <div className="flex flex-wrap items-center gap-3">

                      <h3 className="font-bold text-lg text-violet-50">
                        {exp.role}
                      </h3>

                      <span className="text-[10px] uppercase tracking-wider border border-violet-400/25 text-violet-300 px-3 py-1 rounded-full bg-violet-500/10">
                        {exp.duration}
                      </span>

                    </div>

                    <p className="text-sm text-violet-200/45 leading-6 mt-2">
                      {exp.desc}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </section>


          {/* About Me */}

          <section className="mt-16">

            <div className="relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-7 sm:p-10 shadow-[0_0_40px_rgba(139,92,246,0.06)]">

              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[100px] rounded-full pointer-events-none"></div>

              <div className="relative">

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                    <FaRocket size={21} />
                  </div>

                  <div>

                    <p className="text-xs text-violet-300/50 uppercase tracking-widest">
                      A Little Introduction
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                      A Little About Me
                    </h2>

                  </div>

                </div>

                <p className="text-violet-200/50 leading-8 text-sm sm:text-base">

                  I'm a passionate developer and creative thinker who enjoys
                  building modern digital experiences. With experience in graphic
                  design and a growing foundation in MERN Stack development, I
                  combine creativity with technology to create beautiful and
                  functional products. I enjoy learning new skills, exploring
                  innovative ideas and improving myself through practical projects.

                </p>


                {/* Stats */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

                  {stats.map((stat) => {

                    const Icon = stat.icon

                    return (

                      <div
                        key={stat.label}
                        className="group bg-[#10091b] border border-violet-400/15 rounded-xl p-5 text-center hover:bg-violet-500/[0.08] hover:border-violet-400/40 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(139,92,246,0.12)] transition duration-300"
                      >

                        <Icon className="mx-auto text-violet-300 text-xl mb-3 group-hover:text-fuchsia-300 transition" />

                        <h3 className="text-2xl font-bold">
                          {stat.value}
                        </h3>

                        <p className="text-[10px] sm:text-xs text-violet-300/40 uppercase tracking-wider mt-2">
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

            <div className="text-center mb-10">

              <span className="text-xs uppercase tracking-[4px] text-violet-300/50">
                Tools I Use
              </span>

              <h2 className="text-3xl sm:text-4xl font-black mt-3">

                My Tech

                <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                  {' '}Stack.
                </span>

              </h2>

              <p className="text-sm text-violet-200/40 mt-4">
                Technologies and tools I work with.
              </p>

            </div>


            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">

              {technologies.map((tech) => {

                const Icon = tech.icon

                return (

                  <div
                    key={tech.name}
                    className="group bg-gradient-to-br from-[#180e29] to-[#10091b] border border-violet-400/15 rounded-xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-violet-500/10 hover:border-violet-400/50 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)] transition duration-300"
                  >

                    <Icon className="text-3xl text-violet-300 group-hover:text-fuchsia-300 transition duration-300" />

                    <p className="text-sm font-medium text-violet-200/60 group-hover:text-white transition">
                      {tech.name}
                    </p>

                  </div>

                )

              })}

            </div>

          </section>


          {/* What I Do */}

          <section className="mt-20">

            <div className="text-center mb-10">

              <span className="text-xs uppercase tracking-[4px] text-violet-300/50">
                What I Can Offer
              </span>

              <h2 className="text-3xl sm:text-4xl font-black mt-3">

                What I

                <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                  {' '}Do.
                </span>

              </h2>

              <p className="text-sm text-violet-200/40 mt-4">
                Services and areas I work in.
              </p>

            </div>


            <div className="grid md:grid-cols-3 gap-5">

              {services.map((service) => {

                const Icon = service.icon

                return (

                  <div
                    key={service.title}
                    className="group relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#10091b] border border-violet-400/15 rounded-2xl p-7 hover:border-fuchsia-400/40 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(168,85,247,0.12)] transition duration-300"
                  >

                    <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 blur-[60px] rounded-full pointer-events-none"></div>

                    <div className="relative">

                      <div className="flex justify-between items-center mb-8">

                        <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                          <Icon size={22} />
                        </div>

                        <span className="text-violet-300/20 text-3xl font-black">
                          {service.number}
                        </span>

                      </div>

                      <h3 className="text-xl font-bold mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm text-violet-200/45 leading-7">
                        {service.desc}
                      </p>

                      <div className="w-10 h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mt-7 group-hover:w-full transition-all duration-500"></div>

                    </div>

                  </div>

                )

              })}

            </div>

          </section>


          {/* CTA */}

          <section className="mt-20">

            <div className="relative overflow-hidden bg-gradient-to-br from-[#180e29] to-[#0e0819] border border-violet-400/20 rounded-2xl p-8 sm:p-12 text-center shadow-[0_0_40px_rgba(139,92,246,0.08)]">

              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-violet-500/15 blur-[90px] rounded-full pointer-events-none"></div>

              <div className="relative">

                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white rounded-2xl mx-auto mb-6 shadow-[0_0_25px_rgba(168,85,247,0.35)]">
                  <FaRocket size={22} />
                </div>

                <span className="text-xs uppercase tracking-[4px] text-violet-300/50">
                  Have an Idea?
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-5">

                  Let's Build Something

                  <span className="block mt-2 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                    Amazing.
                  </span>

                </h2>

                <p className="text-violet-200/45 max-w-xl mx-auto mt-5 leading-7 text-sm sm:text-base">
                  Have a project in mind or want to collaborate?
                  Let's discuss your ideas and create something meaningful.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

                  <a
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-8 py-4 rounded-xl font-bold text-sm border border-violet-400/30 shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition duration-300"
                  >

                    Get In Touch

                    <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />

                  </a>

                  <a
                    href="/cv.pdf"
                    download
                    className="inline-flex items-center justify-center gap-3 border border-violet-400/30 bg-violet-500/[0.05] text-violet-100 px-8 py-4 rounded-xl font-bold text-sm hover:bg-violet-500/15 hover:border-fuchsia-400/50 transition duration-300"
                  >

                    <FaDownload />

                    Download CV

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

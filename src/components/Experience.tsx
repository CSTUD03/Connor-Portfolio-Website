'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    title: 'Executive Secretary',
    company: 'Western United States Pipe Band Association',
    date: 'Jan 2023 - Present',
    location: 'Remote',
    description:
      'Primary contact for internal and external communications across bands, judges, and executive council. Support governance through agenda preparation, meeting minutes, and record maintenance. Progressed from President\'s Intern to Executive Secretary through demonstrated leadership.',
  },
  {
    title: 'Guest Services Associate',
    company: 'Arizona State University',
    date: 'Oct 2023 - Present',
    location: 'Tempe, AZ',
    description:
      'Front-line representative in high-volume campus environment. Deliver exceptional customer service through clear communication, quick problem-solving, and accurate handling of operational tasks and financial transactions.',
  },
  {
    title: 'Chair & Founding Member → Advisor',
    company: 'WUSPBA Youth Education Council',
    date: 'Dec 2019 - Present',
    location: 'Remote',
    description:
      'Founded and led the YEC, coordinating educational workshops, competitions, and mentorship initiatives serving youth across the Western United States. Now provide continuity as Advisor, preserving institutional knowledge and mentoring new leaders.',
  },
  {
    title: 'WPC 101 Facilitator',
    company: 'W.P. Carey School of Business',
    date: 'Aug - Dec 2024',
    location: 'Tempe, AZ',
    description:
      'Taught introductory business soft skills to first-year undergraduates. Communicated W.P. Carey expectations and opportunities while mentoring students through their transition to college.',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-20 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-accent-green mb-2">
            Where I&apos;ve Made Impact
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">
            Experience
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="glass-card rounded-2xl p-6 md:p-8 grid md:grid-cols-[180px_1fr] gap-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="md:text-right md:pr-6 md:border-r border-white/15">
                <p className="text-accent-green text-sm tracking-wide mb-1">{exp.date}</p>
                <p className="text-white/50 text-sm">{exp.location}</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-1">{exp.title}</h3>
                <p className="text-white/70 text-sm mb-4">{exp.company}</p>
                <p className="text-white/75 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

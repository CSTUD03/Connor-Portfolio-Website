'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'Supply Chain',
    skills: [
      'Demand Planning',
      'Inventory Management',
      'Logistics',
      'Procurement',
      'Risk Mitigation',
      'Global Operations',
      'Capacity Planning',
      'ERP Systems',
    ],
  },
  {
    title: 'Technical',
    skills: [
      'SQL',
      'Python',
      'Java',
      'Power BI',
      'Tableau',
      'Excel (Advanced)',
      'Data Visualization',
      'Systems Analysis',
    ],
  },
  {
    title: 'Professional',
    skills: [
      'Cross-Functional Collaboration',
      'Stakeholder Communication',
      'Process Improvement',
      'Project Coordination',
      'Analytical Problem Solving',
      'Adaptability',
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-20 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-accent-green mb-2">
            What I Bring
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">
            Skills & Expertise
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-serif text-xl text-white mb-5 pb-4 border-b border-white/10">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

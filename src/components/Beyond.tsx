'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Music, Globe, Mountain } from 'lucide-react'

const interests = [
  {
    icon: Music,
    title: 'Competitive Bagpiper',
    description:
      'International performance experience with deep roots in Scottish culture. Discipline, practice, and community leadership through music.',
  },
  {
    icon: Globe,
    title: 'World Traveler',
    description:
      'Solo travel across 11 countries during my semester abroad. Building adaptability and global perspective one adventure at a time.',
  },
  {
    icon: Mountain,
    title: 'Outdoor Enthusiast',
    description:
      'Backpacking, bikepacking, hiking, and distance running. Finding clarity on the trail and pushing limits in nature.',
  },
]

export default function Beyond() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-accent-green mb-2">
            The Full Picture
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">
            Beyond the Resume
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="glass-card rounded-2xl p-8 text-center hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-6">
                <interest.icon className="w-8 h-8 text-accent-green" />
              </div>
              <h3 className="font-serif text-xl text-white mb-3">{interest.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{interest.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

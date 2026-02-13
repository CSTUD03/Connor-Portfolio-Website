'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  }

  return (
    <section id="about" className="py-20 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-accent-green mb-2">
            Get to Know Me
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">
            About
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="font-serif text-2xl text-white mb-4">The Professional</h3>
            <p className="text-white/80 leading-relaxed">
              I&apos;m pursuing dual degrees in Supply Chain Management and Computer Information Systems at 
              Arizona State University&apos;s W.P. Carey School of Business. With a 3.99 GPA and a semester 
              abroad at the University of Edinburgh, I&apos;ve developed a global perspective on how systems, 
              people, and processes connect. I&apos;m passionate about data-driven decision making, process 
              optimization, and building technology solutions that create real value.
            </p>
          </motion.div>

          <motion.div
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="font-serif text-2xl text-white mb-4">The Person</h3>
            <p className="text-white/80 leading-relaxed">
              When I&apos;m not analyzing supply chains or writing SQL queries, you&apos;ll find me competing as a 
              bagpiper, hiking mountain trails, or exploring new countries. I&apos;ve traveled solo across 11 
              countries and find that the same skills that make a great supply chain professional (adaptability, 
              planning, and communication) also make for unforgettable adventures. Scottish culture runs deep 
              in my life, from music to travel to community leadership.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

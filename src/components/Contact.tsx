'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Linkedin, Phone } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-20 px-6" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-accent-green mb-2">
            Let&apos;s Connect
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">
            Get in Touch
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card-strong rounded-3xl p-8 md:p-12 text-center"
        >
          <p className="font-serif text-xl md:text-2xl italic text-white/90 leading-relaxed mb-10 max-w-lg mx-auto">
            I&apos;m always eager to connect with like-minded professionals. Whether you want to discuss 
            supply chain, technology, or share insights on Scottish culture, let&apos;s talk.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:connor.studulski@gmail.com"
              className="contact-link justify-center"
            >
              <Mail size={18} />
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/connor-j-studulski/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link justify-center"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
            <a href="tel:+14083144180" className="contact-link justify-center">
              <Phone size={18} />
              Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

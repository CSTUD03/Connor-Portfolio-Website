'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-card-strong rounded-3xl p-8 md:p-16 max-w-3xl text-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-serif text-sm tracking-[0.3em] uppercase text-accent-green mb-4"
        >
          Hello, I&apos;m
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-serif text-4xl md:text-6xl font-light text-white mb-2 tracking-wide"
        >
          Connor J. Studulski
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg text-white/70 tracking-wider mb-8"
        >
          Supply Chain & Information Systems · ASU 2027
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="font-serif text-xl md:text-2xl italic font-light text-white/90 leading-relaxed max-w-xl mx-auto mb-10"
        >
          Bridging analytical precision with cultural passion, building systems that connect people through supply chains and Scottish pipe bands alike.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#contact" className="btn-primary">
            Get in Touch
          </a>
          <a href="#experience" className="btn-secondary">
            View Experience
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

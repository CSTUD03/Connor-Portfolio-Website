'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="py-8 text-center text-white/50 text-sm tracking-wide"
    >
      <p>
        Photo: <span className="text-white/70">Old Man of Storr, Isle of Skye</span> · Captured during semester abroad, 2025
      </p>
      <p className="mt-2">
        © {new Date().getFullYear()} Connor J. Studulski
      </p>
    </motion.footer>
  )
}

"use client"

import { motion } from "framer-motion"

export function SectionTitle({ children }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl md:text-5xl font-bold text-center mb-16 text-balance"
    >
      {children}
    </motion.h2>
  )
}

'use client'

import { motion } from 'framer-motion'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  light?: boolean
}

export default function SectionTitle({
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionTitleProps) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${alignClass[align]}`}
    >
      <h2
        className={`text-4xl md:text-5xl font-display font-bold mb-4 ${
          light ? 'text-white' : 'text-gradient'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl max-w-2xl mx-auto ${
            align === 'left' ? 'mx-0' : ''
          } ${light ? 'text-gray-300' : 'text-gray-400'}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-24 bg-gradient-to-r from-sunset-orange to-sunset-gold rounded-full ${
          align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''
        }`}
      />
    </motion.div>
  )
}

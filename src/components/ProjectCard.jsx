import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({ title, description, tags = [], link = '#' }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="block p-5 glass rounded-2xl shadow-neon hover:shadow-xl transition-shadow"
      whileHover={{ rotateX: -5, rotateY: 5, translateZ: 10 }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm opacity-90 mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span key={i} className="px-2 py-1 text-xs rounded-full border border-white/15">{t}</span>
        ))}
      </div>
    </motion.a>
  )
}

'use client'

import { motion } from 'framer-motion'
import { manifesto, education } from '@/lib/data'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'

export function Manifesto() {
  return (
    <section id="about" className="py-24 section-padding">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="label-text mb-4"
        >
          ABOUT ME
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl mb-6"
        >
          <span className="font-serif font-bold text-charcoal-900">Philosophy</span>{' '}
          <span className="font-serif italic text-accent-orange">& Background.</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg text-charcoal-700 leading-relaxed"
        >
          I&apos;m a Computer Science student who loves turning ideas into working software. 
          Whether it&apos;s a full-stack web app, a machine learning model, or solving algorithmic puzzles — 
          I&apos;m always building and learning.
        </motion.p>
      </div>

      {/* Education Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-16"
      >
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <GraduationCap className="text-accent-orange" />
          Education
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {education.map((edu, index) => (
            <div key={index} className="card-base p-6 hover-lift">
              <h4 className="font-semibold text-lg mb-1">{edu.institution}</h4>
              <p className="text-accent-orange text-sm mb-3">{edu.degree}</p>
              <div className="flex flex-wrap gap-4 text-sm text-charcoal-700/70">
                <span className="flex items-center gap-1">
                  <MapPin size={14} /> {edu.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {edu.period}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-charcoal-900">{edu.grade}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Philosophy Cards Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {manifesto.map((item, index) => (
          <motion.article
            key={item.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group card-base p-8 hover-lift cursor-default"
          >
            <span className="text-5xl font-serif font-bold text-cream-300 group-hover:text-accent-orange transition-colors duration-300">
              {item.number}
            </span>
            <h3 className="text-xl font-semibold mt-4 mb-3 group-hover:text-accent-orange transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-charcoal-700 leading-relaxed">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

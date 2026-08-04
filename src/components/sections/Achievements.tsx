'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { achievements, codingProfiles } from '@/lib/data'

export function Achievements() {
  return (
    <section id="achievements" className="py-24 section-padding bg-cream-50">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="label-text mb-4"
        >
          HIGHLIGHTS
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl"
        >
          <span className="font-serif font-bold text-charcoal-900">Achievements</span>{' '}
          <span className="font-serif italic text-accent-orange">& Activities.</span>
        </motion.h2>
      </div>

      {/* Coding Profiles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h3 className="text-lg font-semibold mb-6">Competitive Programming</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {codingProfiles.map((profile, index) => (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group card-base p-6 hover-lift flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: profile.color }}
                >
                  {profile.platform.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-lg group-hover:text-accent-orange transition-colors">
                    {profile.platform}
                  </h4>
                  <p className="text-sm text-charcoal-700/70">@{profile.handle}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-accent-orange">{profile.stats}</p>
                <span className="text-xs text-charcoal-700/60 flex items-center gap-1 justify-end">
                  View Profile <ExternalLink size={12} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Achievement Cards */}
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="card-base p-6 text-center hover-lift group"
          >
            <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
              {achievement.icon}
            </span>
            <h4 className="font-semibold mb-2 group-hover:text-accent-orange transition-colors">
              {achievement.title}
            </h4>
            <p className="text-sm text-charcoal-700/70">
              {achievement.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Teaching Assistant Highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mt-12 p-8 poster-card text-cream-100"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="text-6xl">👨‍🏫</div>
          <div>
            <h3 className="text-xl font-semibold text-accent-orange mb-2">Teaching Assistant</h3>
            <p className="text-cream-300 leading-relaxed">
              Teaching Assistant for the <span className="text-cream-100 font-medium">Introduction to Scripting Languages (ISL)</span> Lab 
              course at LNMIIT. Responsible for mentoring students, conducting lab sessions, and evaluating assignments.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

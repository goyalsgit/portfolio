'use client'

import { motion } from 'framer-motion'
import { BookOpen, TrendingUp } from 'lucide-react'
import { skills, currentlyLearning } from '@/lib/data'

// Color based on skill level
const getSkillColor = (level: number) => {
  if (level >= 80) return 'from-green-500 to-green-600'
  if (level >= 70) return 'from-accent-orange to-accent-terracotta'
  if (level >= 60) return 'from-yellow-500 to-yellow-600'
  return 'from-blue-400 to-blue-500'
}

const getSkillLabel = (level: number) => {
  if (level >= 80) return 'Comfortable'
  if (level >= 70) return 'Good'
  if (level >= 60) return 'Familiar'
  return 'Learning'
}

export function Skills() {
  const skillCategories = Object.entries(skills)

  return (
    <section id="skills" className="py-24 section-padding">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="label-text mb-4"
        >
          MY SKILLS
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl mb-4"
        >
          <span className="font-serif font-bold text-charcoal-900">Skills</span>{' '}
          <span className="font-serif italic text-accent-orange">& Technologies.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-charcoal-700"
        >
          Honest self-assessment of my current abilities. I&apos;m always learning and improving!
        </motion.p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mb-16">
        {skillCategories.map(([key, category], categoryIndex) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
            className="bg-cream-50 border border-cream-300 rounded-lg p-6"
          >
            <h3 className="text-lg font-semibold mb-6 pb-3 border-b border-cream-300">
              {category.title}
            </h3>
            
            <div className="space-y-5">
              {category.items.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-medium text-charcoal-900">{skill.name}</span>
                      {'note' in skill && (
                        <span className="text-charcoal-700/60 ml-2 text-xs">
                          — {skill.note}
                        </span>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      skill.level >= 80 ? 'bg-green-100 text-green-700' :
                      skill.level >= 70 ? 'bg-orange-100 text-orange-700' :
                      skill.level >= 60 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {getSkillLabel(skill.level)}
                    </span>
                  </div>
                  <div className="h-2 bg-cream-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r ${getSkillColor(skill.level)} rounded-full`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Currently Learning Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-accent-orange/10 to-accent-terracotta/10 border border-accent-orange/20 rounded-lg p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-accent-orange/20 rounded-lg">
            <TrendingUp className="text-accent-orange" size={24} />
          </div>
          <h3 className="text-lg font-semibold text-charcoal-900">Currently Learning</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {currentlyLearning.map((item, index) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="px-4 py-2 bg-white border border-accent-orange/30 text-charcoal-900 text-sm font-medium rounded-full flex items-center gap-2"
            >
              <BookOpen size={14} className="text-accent-orange" />
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* CS Fundamentals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mt-8 p-6 card-base"
      >
        <h3 className="text-lg font-semibold mb-4">CS Fundamentals</h3>
        <div className="flex flex-wrap gap-3">
          {['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Computer Networks', 'Operating Systems (Basics)'].map((item) => (
            <span
              key={item}
              className="px-4 py-2 bg-cream-200 text-sm font-medium rounded-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

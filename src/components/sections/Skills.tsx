'use client'

import { motion } from 'framer-motion'
import { Brain, Code2, Database, Server } from 'lucide-react'
import { skills, csFundamentals } from '@/lib/data'
import { Reveal, SplitText } from '@/components/motion/Reveal'

const icons = { code: Code2, server: Server, brain: Brain, database: Database } as const

const getSkillLabel = (level: number) => {
  if (level >= 80) return 'Comfortable'
  if (level >= 70) return 'Good'
  if (level >= 60) return 'Familiar'
  return 'Learning'
}

const getBadgeClass = (level: number) => {
  if (level >= 80) return 'bg-green-100 text-green-700'
  if (level >= 70) return 'bg-orange-100 text-orange-700'
  if (level >= 60) return 'bg-yellow-100 text-yellow-700'
  return 'bg-blue-100 text-blue-700'
}

export function Skills() {
  return (
    <section id="skills" className="py-24 section-padding">
      <div className="max-w-3xl mb-16">
        <Reveal as="p" className="label-text mb-4">MY SKILLS</Reveal>
        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">
          <SplitText text="Skills" className="font-serif font-bold text-charcoal-900" />{' '}
          <SplitText text="& Technologies." className="font-serif italic text-accent-orange" delay={0.15} />
        </h2>
        <Reveal as="p" delay={0.2} className="text-charcoal-700">
          Honest self-assessment, grouped the same way as my resume.
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-5 lg:gap-6 mb-6">
        {skills.map((category, categoryIndex) => {
          const Icon = icons[category.icon]
          return (
            <Reveal key={category.title} delay={categoryIndex * 0.08}>
              <div className="group h-full bg-cream-50 border border-cream-300 rounded-xl p-6 transition-all duration-500 hover:border-accent-orange/40 hover:shadow-[0_20px_50px_-25px_rgba(212,101,47,0.45)]">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-cream-300">
                  <span className="p-2 rounded-lg bg-accent-orange/10 text-accent-orange transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="divide-y divide-cream-200">
                  {category.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ delay: skillIndex * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="py-3 first:pt-1 last:pb-0"
                    >
                      <div className="flex justify-between items-center gap-3 text-sm">
                        <div className="min-w-0">
                          <span className="font-medium text-charcoal-900">{skill.name}</span>
                          {skill.note && (
                            <span className="text-charcoal-700/60 ml-2 text-xs">— {skill.note}</span>
                          )}
                        </div>
                        <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full ${getBadgeClass(skill.level)}`}>
                          {getSkillLabel(skill.level)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="p-6 card-base rounded-xl">
        <h3 className="text-lg font-semibold mb-4">CS Fundamentals</h3>
        <div className="flex flex-wrap gap-3">
          {csFundamentals.map((item) => (
            <span key={item} className="px-4 py-2 bg-cream-200 text-sm font-medium rounded-md">
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

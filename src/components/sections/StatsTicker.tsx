'use client'

import { motion } from 'framer-motion'
import { stats, achievements } from '@/lib/data'

export function StatsTicker() {
  return (
    <div className="bg-charcoal-900 text-cream-100 py-4 overflow-hidden">
      <div className="section-padding flex items-center gap-8 flex-wrap">
        {/* Stats */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-accent-orange px-4 py-2 rounded-sm">
            <span className="text-xl font-bold">{stats.problems}</span>
            <span className="text-xs tracking-wider opacity-80">DSA PROBLEMS</span>
          </div>
          <div className="text-center">
            <span className="text-xl font-bold">{stats.projects}</span>
            <span className="text-xs tracking-wider opacity-80 ml-1">PROJECTS</span>
          </div>
          <div className="text-center">
            <span className="text-xl font-bold">{stats.experience}</span>
            <span className="text-xs tracking-wider opacity-80 ml-1">CODING</span>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-8 bg-cream-100/20" />

        {/* Achievements ticker */}
        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-8 whitespace-nowrap animate-[ticker_25s_linear_infinite]">
            {[...achievements, ...achievements].map((achievement, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-xl">{achievement.icon}</span>
                <div className="text-xs">
                  <p className="font-medium">{achievement.title}</p>
                  <p className="text-cream-400">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

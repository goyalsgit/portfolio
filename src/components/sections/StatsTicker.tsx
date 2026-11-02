'use client'

import { stats, achievements } from '@/lib/data'
import { CountUp } from '@/components/motion/CountUp'

export function StatsTicker() {
  return (
    <div className="bg-charcoal-900 text-cream-100 py-4 overflow-hidden">
      <div className="section-padding flex items-center gap-8 flex-wrap">
        <div className="flex items-center gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={i === 0 ? 'flex items-center gap-2 bg-accent-orange px-4 py-2 rounded-sm' : 'flex items-center gap-1'}
            >
              <CountUp value={stat.value} className="text-xl font-bold tabular-nums" />
              <span className="text-xs tracking-wider opacity-80 ml-1">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hidden md:block w-px h-8 bg-cream-100/20" />

        {/* Edge-faded marquee; pauses on hover */}
        <div className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max items-center gap-10 whitespace-nowrap animate-ticker hover:[animation-play-state:paused]">
            {[...achievements, ...achievements].map((achievement, index) => (
              <div key={index} className="flex items-center gap-2" aria-hidden={index >= achievements.length}>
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

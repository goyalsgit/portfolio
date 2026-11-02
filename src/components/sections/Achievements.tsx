'use client'

import { ExternalLink } from 'lucide-react'
import { achievements, codingProfiles, positions } from '@/lib/data'
import { Reveal, SplitText } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'

export function Achievements() {
  return (
    <section id="achievements" className="py-24 section-padding bg-cream-50">
      <div className="max-w-3xl mb-16">
        <Reveal as="p" className="label-text mb-4">HIGHLIGHTS</Reveal>
        <h2 className="text-4xl md:text-5xl lg:text-6xl">
          <SplitText text="Achievements" className="font-serif font-bold text-charcoal-900" />{' '}
          <SplitText text="& Activities." className="font-serif italic text-accent-orange" delay={0.15} />
        </h2>
      </div>

      {/* Coding profiles */}
      <div className="mb-12">
        <Reveal as="h3" className="text-lg font-semibold mb-6">Competitive Programming</Reveal>
        <div className="grid md:grid-cols-2 gap-4">
          {codingProfiles.map((profile, index) => (
            <Reveal key={profile.platform} delay={index * 0.1} direction="right">
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-base rounded-xl p-6 hover-lift flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                    style={{ backgroundColor: profile.color }}
                  >
                    {profile.platform.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg group-hover:text-accent-orange transition-colors">{profile.platform}</h4>
                    <p className="text-sm text-charcoal-700/70">@{profile.handle}</p>
                    <p className="text-xs text-charcoal-700/60 mt-0.5">{profile.detail}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold text-accent-orange tabular-nums">
                    <CountUp value={profile.stats} />
                  </p>
                  <span className="text-xs text-charcoal-700/60 flex items-center gap-1 justify-end">
                    View Profile <ExternalLink size={12} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Achievement cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {achievements.map((achievement, index) => (
          <Reveal key={achievement.title} delay={index * 0.07}>
            <div className="h-full card-base rounded-xl p-6 text-center hover-lift group">
              <span className="text-4xl mb-4 block transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">
                {achievement.icon}
              </span>
              <h4 className="font-semibold mb-2 group-hover:text-accent-orange transition-colors">{achievement.title}</h4>
              <p className="text-sm text-charcoal-700/70">{achievement.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Positions of responsibility */}
      <div className="mt-12">
        <Reveal as="h3" className="text-lg font-semibold mb-6">Positions of Responsibility</Reveal>
        <div className="grid md:grid-cols-2 gap-4">
          {positions.map((pos, index) => (
            <Reveal key={pos.title} delay={index * 0.1}>
              <div className="h-full p-8 poster-card rounded-xl text-cream-100 group">
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  <div className="text-5xl transition-transform duration-500 group-hover:scale-110">{pos.icon}</div>
                  <div>
                    <h4 className="text-xl font-semibold text-accent-orange">{pos.title}</h4>
                    <p className="text-sm text-cream-100 font-medium mb-2">{pos.org}</p>
                    <p className="text-cream-300 leading-relaxed text-sm">{pos.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

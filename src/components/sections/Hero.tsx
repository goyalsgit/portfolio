'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, ShieldCheck, Trophy } from 'lucide-react'
import { siteConfig, codingProfiles, projects } from '@/lib/data'
import { Button } from '@/components/ui/Button'
import { BrowserFrame } from '@/components/preview/BrowserFrame'
import { SplitText, EASE } from '@/components/motion/Reveal'
import { DotsBackground } from '@/components/motion/DotsBackground'
import { LiveLeetCode } from '@/components/interactive/LiveLeetCode'
import { ConfettiButton } from '@/components/interactive/ConfettiButton'

const bookflow = projects.find((p) => p.id === 'bookflow')!
const drishtiq = projects.find((p) => p.id === 'drishtiq')!

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, delay, ease: EASE },
})

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const frontY = useTransform(scrollYProgress, [0, 1], [0, -140])

  return (
    <section ref={ref} className="relative min-h-screen pt-32 pb-20 section-padding bg-cream-100 overflow-hidden">
      <div aria-hidden className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-accent-orange/10 blur-3xl" />
      <DotsBackground toggleClassName="absolute bottom-6 left-6 md:left-12 lg:left-20 xl:left-32" />

      <div className="relative grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        {/* Content */}
        <div className="space-y-8">
          <motion.p {...fadeUp(0)} className="label-text text-charcoal-700">
            HI THERE, I&apos;M
          </motion.p>

          <h1 className="space-y-2">
            <span className="block font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-charcoal-900 leading-[0.95]">
              <SplitText text="Devansh Goyal" delay={0.1} stagger={0.1} />
            </span>
            <span className="block font-serif italic font-normal text-3xl md:text-4xl lg:text-5xl text-accent-orange">
              <SplitText text="Full-Stack & AI Engineer." delay={0.35} stagger={0.06} />
            </span>
          </h1>

          <motion.p {...fadeUp(0.5)} className="text-lg text-charcoal-700 max-w-lg leading-relaxed">
            B.Tech CSE student at LNMIIT (2023–27). I build backends that stay correct under load, AI tools
            that cite their evidence, and computer-vision apps that run on a normal webcam.
          </motion.p>

          <motion.div {...fadeUp(0.6)} className="border-l-4 border-accent-orange pl-6 py-3 bg-cream-50">
            <p className="label-text mb-2 text-charcoal-700">WHAT I&apos;M UP TO</p>
            <p className="text-charcoal-700 leading-relaxed">
              Building <strong className="text-charcoal-900">DrishtiQ</strong>, an AI copilot for product issues, and solving DSA
              daily: 700+ on LeetCode, rating 1820 (top 8%).{' '}
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                🎯 Open to Internships
              </span>
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.7)} className="flex flex-wrap gap-4">
            <a href={siteConfig.resumeUrl} download="Devansh_Goyal_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <ConfettiButton>
                <Button variant="primary" className="gap-2">
                  <Download size={16} /> Download Resume
                </Button>
              </ConfettiButton>
            </a>
            <a href="#projects">
              <Button variant="outline">See My Projects →</Button>
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.8)} className="flex flex-wrap gap-3 pt-2">
            <LiveLeetCode username="Dev_code_01" />
            {codingProfiles.slice(1).map((profile) => (
              <a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-cream-50 border border-cream-300 rounded-sm hover:border-accent-orange hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: profile.color }} />
                <span className="text-sm font-medium text-charcoal-900 group-hover:text-accent-orange transition-colors">
                  {profile.platform}
                </span>
                <span className="text-xs text-charcoal-700">{profile.stats}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Stacked live project previews */}
        <div className="relative h-[420px] md:h-[520px] lg:h-[560px]">
          <motion.div
            style={{ y: backY }}
            initial={{ opacity: 0, x: 60, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 3 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
            className="absolute top-0 right-0 w-[88%]"
          >
            <Link href={`/projects/${drishtiq.id}`} aria-label="DrishtiQ case study" className="block hover:-translate-y-1 transition-transform duration-500">
              <BrowserFrame url={drishtiq.liveUrl} live>
                <div className="relative aspect-[16/10]">
                  <Image src="/projects/drishtiq/overview.png" alt="DrishtiQ dashboard" fill priority sizes="(min-width: 1024px) 560px, 90vw" className="object-cover object-top" />
                </div>
              </BrowserFrame>
            </Link>
          </motion.div>

          <motion.div
            style={{ y: frontY }}
            initial={{ opacity: 0, x: -60, rotate: -5 }}
            animate={{ opacity: 1, x: 0, rotate: -3 }}
            transition={{ duration: 1, delay: 0.5, ease: EASE }}
            className="absolute bottom-0 left-0 w-[82%]"
          >
            <Link href={`/projects/${bookflow.id}`} aria-label="BookFlow case study" className="block hover:-translate-y-1 transition-transform duration-500">
              <BrowserFrame url={bookflow.liveUrl} live>
                <div className="relative aspect-[16/10]">
                  <Image src="/projects/bookflow/home.png" alt="BookFlow booking platform" fill priority sizes="(min-width: 1024px) 520px, 85vw" className="object-cover object-top" />
                </div>
              </BrowserFrame>
            </Link>
          </motion.div>

          {/* Floating proof cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 1, duration: 0.5 }, scale: { delay: 1, duration: 0.5 }, y: { delay: 1.5, duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute top-[42%] -left-2 md:-left-6 z-10 bg-cream-50 border border-cream-300 rounded-lg p-3 shadow-xl flex items-center gap-3"
          >
            <span className="p-2 rounded-md bg-green-100 text-green-700"><ShieldCheck size={18} /></span>
            <div>
              <p className="text-sm font-semibold text-charcoal-900">0 double-bookings</p>
              <p className="text-[11px] text-charcoal-700/70">100 concurrent attempts</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, 8, 0] }}
            transition={{ opacity: { delay: 1.2, duration: 0.5 }, scale: { delay: 1.2, duration: 0.5 }, y: { delay: 1.7, duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute -bottom-4 right-2 md:right-6 z-10 bg-charcoal-900 text-cream-50 rounded-lg p-3 shadow-xl flex items-center gap-3"
          >
            <span className="p-2 rounded-md bg-accent-orange/20 text-accent-orange"><Trophy size={18} /></span>
            <div>
              <p className="text-sm font-semibold">LeetCode 1820</p>
              <p className="text-[11px] text-cream-400">Top 8% · 700+ solved</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

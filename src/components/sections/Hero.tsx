'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Brain, Rocket, Download } from 'lucide-react'
import { siteConfig, codingProfiles } from '@/lib/data'
import { Button } from '@/components/ui/Button'

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="min-h-screen pt-32 pb-20 section-padding bg-cream-100">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Content */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 30 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <p className="label-text text-charcoal-700">HI THERE, I&apos;M</p>
          
          <h1 className="space-y-2">
            <span className="block font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-charcoal-900 leading-[0.9]">
              Devansh
            </span>
            <span className="block font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-charcoal-900 leading-[0.9]">
              Goyal
            </span>
            <span className="block font-serif italic font-normal text-3xl md:text-4xl lg:text-5xl text-accent-orange">
              CS Student & Builder.
            </span>
          </h1>

          <p className="text-lg text-charcoal-700 max-w-lg leading-relaxed">
            B.Tech CSE student at LNMIIT (2023-27). I love building projects to learn new technologies — 
            from full-stack web apps to ML experiments. Currently looking for internship opportunities 
            to grow as a developer.
          </p>

          <div className="border-l-4 border-accent-orange pl-6 py-2 bg-cream-50">
            <p className="label-text mb-2 text-charcoal-700">WHAT I&apos;M UP TO</p>
            <p className="text-charcoal-700 leading-relaxed">
              Solving DSA problems daily (500+ on LeetCode), building side projects, 
              and exploring ML/NLP. Always learning something new!{' '}
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                🎯 Open to Internships
              </span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <a 
              href={siteConfig.resumeUrl} 
              download="Devansh_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" className="gap-2">
                <Download size={16} /> Download Resume
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline">
                Get In Touch →
              </Button>
            </a>
          </div>

          {/* Coding Profiles */}
          <div className="flex flex-wrap gap-3 pt-4">
            {codingProfiles.map((profile) => (
              <a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-cream-50 border border-cream-300 rounded-sm hover:border-accent-orange transition-colors group"
              >
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: profile.color }}
                />
                <span className="text-sm font-medium text-charcoal-900 group-hover:text-accent-orange transition-colors">
                  {profile.platform}
                </span>
                <span className="text-xs text-charcoal-700">
                  {profile.stats}
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={mounted ? { opacity: 0, scale: 0.95 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Main Poster */}
          <div className="poster-card aspect-[3/4] p-8 flex flex-col justify-between">
            <div className="text-accent-orange text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold tracking-wider">BUILD</p>
            </div>
            
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-accent-orange/20 flex items-center justify-center">
                  <Code2 className="w-14 h-14 md:w-16 md:h-16 text-accent-orange" />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-accent-orange/30"
                />
                
                {/* Floating icons */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 p-2 bg-charcoal-800 rounded-full"
                >
                  <Brain className="w-5 h-5 text-accent-orange" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute -bottom-4 -left-4 p-2 bg-charcoal-800 rounded-full"
                >
                  <Rocket className="w-5 h-5 text-accent-orange" />
                </motion.div>
              </div>
            </div>

            <div className="text-center space-y-2">
              <p className="text-accent-orange font-serif text-3xl md:text-4xl font-bold tracking-wider">LEARN</p>
              <p className="text-cream-400 font-sans text-lg tracking-[0.3em]">GROW</p>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 left-4 flex gap-1">
              <div className="w-2 h-2 bg-accent-orange rounded-full" />
              <div className="w-2 h-2 bg-accent-orange/60 rounded-full" />
              <div className="w-2 h-2 bg-accent-orange/30 rounded-full" />
            </div>
            
            <div className="absolute bottom-4 right-4 text-cream-400 text-xs tracking-widest">
              LNMIIT &apos;27
            </div>
          </div>

          {/* Floating Card */}
          <motion.div
            initial={mounted ? { opacity: 0, x: 20 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-cream-50 border border-cream-300 rounded-sm p-4 shadow-lg flex items-center gap-3"
          >
            <span className="text-2xl">💻</span>
            <div>
              <p className="text-sm font-medium text-charcoal-900">500+ Problems</p>
              <p className="text-xs text-charcoal-700/60">on LeetCode</p>
            </div>
          </motion.div>

          {/* Background decoration */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cream-200/50 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  )
}

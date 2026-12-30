'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface Milestone {
  id: string
  label: string
  threshold: number
}

const milestones: Milestone[] = [
  { id: 'hero', label: 'Met Devansh', threshold: 0.05 },
  { id: 'projects', label: 'Saw projects', threshold: 0.35 },
  { id: 'skills', label: 'Checked skills', threshold: 0.6 },
  { id: 'contact', label: 'Found contact', threshold: 0.85 },
]

/** Shows scroll progress and achievement unlocks as the visitor explores the page. */
export function ScrollProgressTracker() {
  const [progress, setProgress] = useState(0)
  const [unlocked, setUnlocked] = useState<string[]>([])
  const [showBadge, setShowBadge] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      const pct = total > 0 ? Math.min(scrolled / total, 1) : 0
      setProgress(pct)

      for (const m of milestones) {
        if (pct >= m.threshold && !unlocked.includes(m.id)) {
          setUnlocked((prev) => [...prev, m.id])
          setShowBadge(m.label)
          setTimeout(() => setShowBadge(null), 3000)
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [unlocked])

  if (progress < 0.05) return null

  return (
    <>
      {/* Achievement toast */}
      <AnimatePresence>
        {showBadge && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 right-6 z-[70] flex items-center gap-2 px-4 py-2.5 bg-charcoal-900 text-cream-50 rounded-lg shadow-xl"
          >
            <CheckCircle2 size={18} className="text-green-400" />
            <span className="text-sm font-medium">{showBadge} ✓</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating progress pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-8 right-8 z-40 bg-cream-50 border-2 border-cream-300 rounded-full px-5 py-3 shadow-xl"
      >
        <div className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-charcoal-900">{Math.round(progress * 100)}%</span>
          <div className="w-20 h-2 bg-cream-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent-orange rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
            />
          </div>
          <span className="text-charcoal-600 font-medium">{unlocked.length}/{milestones.length}</span>
        </div>
      </motion.div>
    </>
  )
}

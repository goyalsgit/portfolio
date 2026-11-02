'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { siteConfig } from '@/lib/data'
import { cn } from '@/lib/utils'

// Loaded only when the dots are switched on, so visitors who turn them off never download it.
const DotsCanvas = dynamic(() => import('./DotsCanvas').then((m) => m.DotsCanvas), { ssr: false })

const STORAGE_KEY = 'portfolio:dots'

/**
 * Remembers the visitor's choice. First visit: on, unless the visitor prefers
 * reduced motion or has Data Saver enabled.
 */
function useDotsPreference() {
  const [enabled, setEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved !== null) {
      setEnabled(saved === '1')
      return
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    setEnabled(!reduceMotion && !saveData)
  }, [])

  const toggle = () =>
    setEnabled((prev) => {
      const next = !prev
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      return next
    })

  return { enabled, toggle }
}

/** Animated dots layer plus a small on/off switch. Place inside a `relative` container. */
export function DotsBackground({ toggleClassName }: { toggleClassName?: string }) {
  const { enabled, toggle } = useDotsPreference()

  if (!siteConfig.dotsBackground) return null

  return (
    <>
      <AnimatePresence>
        {enabled && (
          <motion.div
            key="dots"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
          >
            <DotsCanvas className="w-full h-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {enabled !== null && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={enabled}
          title={enabled ? 'Turn off background animation' : 'Turn on background animation'}
          className={cn(
            'z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-medium tracking-wider backdrop-blur-sm transition-all duration-300',
            enabled
              ? 'bg-charcoal-900/90 border-charcoal-900 text-cream-50 hover:bg-charcoal-800'
              : 'bg-cream-50/80 border-cream-300 text-charcoal-700 hover:border-accent-orange hover:text-accent-orange',
            toggleClassName
          )}
        >
          <Sparkles size={12} className={enabled ? 'text-accent-orange' : undefined} />
          DOTS {enabled ? 'ON' : 'OFF'}
        </button>
      )}
    </>
  )
}

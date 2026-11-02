'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin accent bar at the top of the page that tracks scroll position. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-accent-orange via-accent-gold to-accent-orange"
    />
  )
}

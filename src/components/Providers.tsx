'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { ScrollProgress } from '@/components/motion/ScrollProgress'

/** Respects the visitor's "reduce motion" OS setting for every framer-motion animation. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {children}
    </MotionConfig>
  )
}

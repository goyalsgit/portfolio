'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/**
 * Animates the first number inside a string, keeping its prefix/suffix,
 * decimals and thousands separators. "2,200+ req/s" counts 0 → 2,200.
 */
export function CountUp({
  value,
  duration = 1.6,
  className,
}: {
  value: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  const match = value.match(/\d[\d,]*(\.\d+)?/)
  const [display, setDisplay] = useState(match ? value.replace(match[0], formatLike(match[0], 0)) : value)

  useEffect(() => {
    if (!match) return
    const target = parseFloat(match[0].replace(/,/g, ''))
    if (reduceMotion || !inView) {
      if (reduceMotion) setDisplay(value)
      return
    }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(value.replace(match[0], formatLike(match[0], latest))),
      onComplete: () => setDisplay(value),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value, duration])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

function formatLike(template: string, n: number) {
  const decimals = template.includes('.') ? template.split('.')[1].length : 0
  const fixed = n.toFixed(decimals)
  if (!template.includes(',')) return fixed
  const [int, dec] = fixed.split('.')
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return dec ? `${withCommas}.${dec}` : withCommas
}

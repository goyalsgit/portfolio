'use client'

import { useRef } from 'react'
import confetti from 'canvas-confetti'
import type { ReactNode, ButtonHTMLAttributes } from 'react'

/** Wraps any button and fires confetti when clicked. */
export function ConfettiButton({ children, onClick, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current
    if (btn) {
      const rect = btn.getBoundingClientRect()
      const x = (rect.left + rect.width / 2) / window.innerWidth
      const y = (rect.top + rect.height / 2) / window.innerHeight
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { x, y },
        colors: ['#D4652F', '#C45A2C', '#D4A82F', '#FAF8F5'],
        disableForReducedMotion: true,
      })
    }
    onClick?.(e)
  }

  return (
    <button ref={btnRef} onClick={handleClick} {...props}>
      {children}
    </button>
  )
}

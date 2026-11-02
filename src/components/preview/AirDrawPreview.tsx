'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// 21 MediaPipe hand landmarks in a "pointing" pose, index fingertip (8) at the origin.
const HAND: [number, number][] = [
  [22, 80], [8, 70], [-4, 60], [-12, 52], [-18, 46], // wrist + thumb
  [6, 38], [4, 24], [2, 12], [0, 0], // index
  [16, 40], [20, 30], [24, 38], [22, 46], // middle (curled)
  [26, 44], [30, 36], [32, 44], [30, 50], // ring
  [34, 50], [38, 44], [40, 50], [38, 56], // pinky
]
const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
]

// Cursive "hello", drawn as one continuous stroke.
const WORD_PATH =
  'M 30 150 C 50 120 72 50 62 38 C 52 28 42 70 46 150 C 52 120 70 104 82 112 C 92 120 88 142 100 148 ' +
  'C 116 150 136 130 126 118 C 116 108 104 132 120 146 C 132 154 148 146 158 132 ' +
  'C 176 100 186 42 172 36 C 160 32 156 96 168 144 C 172 152 182 150 192 134 ' +
  'C 210 100 220 42 206 36 C 194 32 190 96 202 144 C 206 152 216 150 226 134 ' +
  'C 232 118 254 108 260 126 C 266 144 246 154 238 140 C 230 126 246 112 264 122 C 276 128 288 124 300 114'

const DRAW_MS = 4200
const HOLD_MS = 2200

/** Animated illustration: a tracked hand writes "hello" in the air, then TrOCR reads it. */
export function AirDrawPreview({ compact = false }: { compact?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const handRef = useRef<SVGGElement>(null)
  const inView = useInView(wrapRef, { amount: 0.3 })
  const reduceMotion = useReducedMotion()
  const [recognised, setRecognised] = useState(false)

  useEffect(() => {
    const path = pathRef.current
    const hand = handRef.current
    if (!path || !hand) return
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`

    const place = (p: number) => {
      path.style.strokeDashoffset = `${length * (1 - p)}`
      const pt = path.getPointAtLength(length * p)
      hand.setAttribute('transform', `translate(${pt.x} ${pt.y})`)
    }

    if (reduceMotion || !inView) {
      place(reduceMotion ? 1 : 0)
      setRecognised(!!reduceMotion)
      return
    }

    let raf = 0
    let start = performance.now()
    const tick = (now: number) => {
      const t = now - start
      if (t < DRAW_MS) {
        const p = t / DRAW_MS
        place(p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)
        setRecognised(false)
      } else if (t < DRAW_MS + HOLD_MS) {
        place(1)
        setRecognised(true)
      } else {
        start = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduceMotion])

  return (
    <div
      ref={wrapRef}
      className="relative w-full h-full overflow-hidden bg-[#14111c] text-white"
      role="img"
      aria-label="Illustration: a tracked hand writes the word hello in the air and the model recognises it as text"
    >
      {/* webcam-style grid + vignette */}
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65))]" />

      <div className="absolute top-3 left-3 flex items-center gap-2 text-[10px] tracking-widest font-medium">
        <span className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/40">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> WEBCAM
        </span>
        {!compact && <span className="px-2 py-1 rounded bg-black/40 text-purple-200">MediaPipe · 21 landmarks</span>}
      </div>
      <span className="absolute top-3 right-3 px-2 py-1 rounded bg-black/40 text-[10px] tracking-widest text-white/60">
        ILLUSTRATION
      </span>

      <svg viewBox="0 0 330 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="ink" x1="0" x2="1">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#F0ABFC" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          ref={pathRef}
          d={WORD_PATH}
          fill="none"
          stroke="url(#ink)"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />
        <g ref={handRef}>
          {BONES.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={HAND[a][0]}
              y1={HAND[a][1]}
              x2={HAND[b][0]}
              y2={HAND[b][1]}
              stroke="#5EEAD4"
              strokeWidth={1.4}
              strokeOpacity={0.85}
            />
          ))}
          {HAND.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 8 ? 3.4 : 2} fill={i === 8 ? '#F0ABFC' : '#FDE68A'} />
          ))}
          <circle cx={0} cy={0} r={8} fill="none" stroke="#F0ABFC" strokeOpacity={0.6}>
            <animate attributeName="r" values="5;10;5" dur="1.4s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      <div
        className={`absolute left-1/2 -translate-x-1/2 bottom-3 flex items-center gap-2 px-3 py-2 rounded-lg bg-white text-charcoal-900 text-xs font-medium shadow-lg transition-all duration-500 ${
          recognised ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <span className="text-purple-700 font-semibold">TrOCR</span>
        <span className="text-charcoal-700/60">→</span>
        <span className="font-mono text-sm">&quot;hello&quot;</span>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

const LINK_DIST = 130 // px between dots before a line is drawn
const MOUSE_DIST = 170 // px from cursor before dots connect to it
const MAX_DOTS = 70

/**
 * Lightweight "connected dots" background on a single 2D canvas.
 * No dependencies. Pauses when off-screen or when the tab is hidden,
 * caps pixel density, scales dot count to the area, and draws a single
 * still frame for visitors who prefer reduced motion.
 */
export function DotsCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    let width = 0
    let height = 0
    let dots: Dot[] = []
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999 }

    const makeDot = (): Dot => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.3 + 0.9,
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.min(MAX_DOTS, Math.max(18, Math.round((width * height) / 16000)))
      while (dots.length < target) dots.push(makeDot())
      dots = dots.slice(0, target)
    }

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, width, height)

      if (move) {
        for (const d of dots) {
          d.x += d.vx
          d.y += d.vy
          if (d.x < 0 || d.x > width) d.vx *= -1
          if (d.y < 0 || d.y > height) d.vy *= -1
        }
      }

      // dot-to-dot links
      ctx.lineWidth = 1
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist2 = dx * dx + dy * dy
          if (dist2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(dist2) / LINK_DIST) * 0.18
            ctx.strokeStyle = `rgba(26, 26, 26, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // dots, plus orange links to the cursor
      for (const d of dots) {
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const near = dist < MOUSE_DIST
        if (near) {
          ctx.strokeStyle = `rgba(212, 101, 47, ${(1 - dist / MOUSE_DIST) * 0.55})`
          ctx.beginPath()
          ctx.moveTo(d.x, d.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
        ctx.fillStyle = near ? 'rgba(212, 101, 47, 0.85)' : 'rgba(26, 26, 26, 0.32)'
        ctx.beginPath()
        ctx.arc(d.x, d.y, near ? d.r + 0.6 : d.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      draw(true)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (reduceMotion || raf || !visible || document.hidden) return
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    resize()
    if (reduceMotion) draw(false)
    else start()

    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw(false)
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onPointerLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    if (finePointer && !reduceMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className={className} />
}

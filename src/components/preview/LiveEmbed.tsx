'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, Monitor, MousePointerClick, Smartphone, Tablet } from 'lucide-react'
import { cn } from '@/lib/utils'

const DEVICES = {
  desktop: { label: 'Desktop', icon: Monitor, width: 1280, height: 800 },
  tablet: { label: 'Tablet', icon: Tablet, width: 820, height: 1000 },
  mobile: { label: 'Mobile', icon: Smartphone, width: 390, height: 780 },
} as const

type Device = keyof typeof DEVICES

interface LiveEmbedProps {
  src: string
  title: string
  poster?: string
}

/**
 * Click-to-load live iframe. The app renders at a real device width and is
 * scaled down to fit, so the layout looks the same as on a real screen.
 */
export function LiveEmbed({ src, title, poster }: LiveEmbedProps) {
  const [device, setDevice] = useState<Device>('desktop')
  const [active, setActive] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setContainerWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const spec = DEVICES[device]
  const maxWidth = device === 'desktop' ? containerWidth : Math.min(containerWidth, device === 'tablet' ? 520 : 300)
  const scale = maxWidth > 0 ? Math.min(1, maxWidth / spec.width) : 0.5
  const frameHeight = spec.height * scale

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-cream-50 border-b border-cream-300">
        <div className="flex gap-1 p-1 bg-cream-200 rounded-lg" role="tablist" aria-label="Preview size">
          {(Object.keys(DEVICES) as Device[]).map((key) => {
            const D = DEVICES[key]
            const Icon = D.icon
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={device === key}
                onClick={() => setDevice(key)}
                className={cn(
                  'relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
                  device === key ? 'text-charcoal-900' : 'text-charcoal-700/70 hover:text-charcoal-900'
                )}
              >
                {device === key && (
                  <motion.span
                    layoutId="device-pill"
                    className="absolute inset-0 bg-white rounded-md shadow-sm"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={14} className="relative" />
                <span className="relative hidden sm:inline">{D.label}</span>
              </button>
            )
          })}
        </div>
        <span className="text-[11px] tracking-wider text-charcoal-700/60">
          {spec.width}×{spec.height} · {Math.round(scale * 100)}%
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full flex justify-center bg-[radial-gradient(circle_at_1px_1px,#E5E1D8_1px,transparent_0)] [background-size:18px_18px] bg-cream-100 py-6 px-4 overflow-hidden"
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 220, damping: 30 }}
          className={cn(
            'relative overflow-hidden bg-white shadow-xl',
            device === 'desktop' ? 'rounded-md' : 'rounded-[28px] ring-8 ring-charcoal-900'
          )}
          style={{ width: spec.width * scale, height: frameHeight }}
        >
          {active ? (
            <>
              <iframe
                src={src}
                title={title}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"
                allow="clipboard-write"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute top-0 left-0 border-0 origin-top-left bg-white"
                style={{ width: spec.width, height: spec.height, transform: `scale(${scale})` }}
              />
              <AnimatePresence>
                {!loaded && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/90 text-charcoal-700"
                  >
                    <Loader2 className="animate-spin text-accent-orange" />
                    <p className="text-sm">Waking up the live app…</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setActive(true)}
              className="group absolute inset-0 w-full h-full"
              aria-label={`Load live preview of ${title}`}
            >
              {poster && (
                <Image
                  src={poster}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 900px, 100vw"
                  className="object-cover object-top blur-[1px] scale-[1.02] transition-all duration-700 group-hover:blur-0 group-hover:scale-100"
                />
              )}
              <span className="absolute inset-0 bg-charcoal-900/40 group-hover:bg-charcoal-900/25 transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex items-center gap-2 px-5 py-3 rounded-full bg-white text-charcoal-900 text-sm font-semibold shadow-lg transition-transform duration-300 group-hover:scale-105">
                  <span className="absolute -inset-1 rounded-full border-2 border-white/60 animate-ping opacity-40" />
                  <MousePointerClick size={16} className="text-accent-orange" />
                  Load live app
                </span>
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </div>
  )
}

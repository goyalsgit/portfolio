'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { ProjectScreenshot } from '@/lib/data'
import { cn } from '@/lib/utils'

/** Crossfading screenshot viewer with thumbnails and a fullscreen lightbox. */
export function ScreenshotGallery({ shots, autoPlay = true }: { shots: ProjectScreenshot[]; autoPlay?: boolean }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox] = useState(false)

  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + shots.length) % shots.length), [shots.length])

  useEffect(() => {
    if (!autoPlay || paused || lightbox || shots.length < 2) return
    const id = setInterval(() => go(1), 4500)
    return () => clearInterval(id)
  }, [autoPlay, paused, lightbox, go, shots.length])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, go])

  const shot = shots[index]

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <button
        type="button"
        onClick={() => setLightbox(true)}
        className="group relative block w-full aspect-[16/10] overflow-hidden bg-cream-100 cursor-zoom-in"
        aria-label={`Open screenshot: ${shot.caption}`}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={shot.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(min-width: 1024px) 900px, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>
        <span className="absolute top-3 right-3 p-2 rounded-md bg-charcoal-900/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 size={14} />
        </span>
      </button>

      {shots.length > 1 && (
        <div className="flex items-center gap-3 p-3 border-t border-cream-300 bg-cream-50">
          <button
            type="button"
            onClick={() => go(-1)}
            className="p-1.5 rounded-md hover:bg-cream-200 transition-colors"
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex-1 flex gap-2 overflow-x-auto">
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  'relative h-12 aspect-[16/10] shrink-0 rounded-md overflow-hidden border-2 transition-all duration-300',
                  i === index ? 'border-accent-orange' : 'border-transparent opacity-60 hover:opacity-100'
                )}
                aria-label={`Show screenshot: ${s.caption}`}
              >
                <Image src={s.src} alt="" fill sizes="80px" className="object-cover object-top" />
              </button>
            ))}
          </div>
          <p className="hidden sm:block text-xs text-charcoal-700 max-w-[220px] truncate">{shot.caption}</p>
          <button
            type="button"
            onClick={() => go(1)}
            className="p-1.5 rounded-md hover:bg-cream-200 transition-colors"
            aria-label="Next screenshot"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[80] bg-charcoal-900/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot viewer"
          >
            <button
              type="button"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <motion.div
              key={shot.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-6xl"
              style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={shot.src} alt={shot.alt} fill sizes="100vw" className="object-contain rounded-lg" />
            </motion.div>
            <div className="mt-4 flex items-center gap-4 text-cream-100" onClick={(e) => e.stopPropagation()}>
              {shots.length > 1 && (
                <button type="button" onClick={() => go(-1)} className="p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label="Previous">
                  <ChevronLeft size={18} />
                </button>
              )}
              <p className="text-sm">
                {shot.caption} <span className="text-cream-400">· {index + 1}/{shots.length}</span>
              </p>
              {shots.length > 1 && (
                <button type="button" onClick={() => go(1)} className="p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label="Next">
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

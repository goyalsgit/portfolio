'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Images, Info, MonitorPlay } from 'lucide-react'
import type { Project } from '@/lib/data'
import { BrowserFrame } from './BrowserFrame'
import { ScreenshotGallery } from './ScreenshotGallery'
import { LiveEmbed } from './LiveEmbed'
import { AirDrawPreview } from './AirDrawPreview'
import { cn } from '@/lib/utils'

/** Small preview used on project cards. Cycles screenshots while hovered. */
export function ProjectCardPreview({ project, hovered }: { project: Project; hovered: boolean }) {
  const shots = project.preview.screenshots ?? []
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!hovered || shots.length < 2) {
      setI(0)
      return
    }
    const id = setInterval(() => setI((n) => (n + 1) % shots.length), 1600)
    return () => clearInterval(id)
  }, [hovered, shots.length])

  return (
    <BrowserFrame url={project.liveUrl ?? project.githubUrl} live={project.status === 'Live' || !!project.preview.embedUrl}>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.preview.kind === 'animation' ? (
          <AirDrawPreview compact />
        ) : (
          <AnimatePresence initial={false}>
            <motion.div
              key={shots[i]?.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              {shots[i] && (
                <Image
                  src={shots[i].src}
                  alt={shots[i].alt}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className={cn(
                    'object-cover object-top transition-transform duration-[1.4s] ease-out',
                    hovered ? 'scale-[1.06]' : 'scale-100'
                  )}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {shots.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {shots.map((s, n) => (
              <span
                key={s.src}
                className={cn('h-1.5 rounded-full transition-all duration-500', n === i ? 'w-5 bg-charcoal-900' : 'w-1.5 bg-charcoal-900/30')}
              />
            ))}
          </div>
        )}
      </div>
    </BrowserFrame>
  )
}

type Tab = 'live' | 'screens' | 'demo'

/** Full preview on the project page: live embed, screenshot gallery or animation. */
export function ProjectPreview({ project }: { project: Project }) {
  const { preview } = project
  const shots = preview.screenshots ?? []

  const tabs: { id: Tab; label: string; icon: typeof MonitorPlay }[] = []
  if (preview.kind === 'embed' && preview.embedUrl) tabs.push({ id: 'live', label: 'Live app', icon: MonitorPlay })
  if (preview.kind === 'animation') tabs.push({ id: 'demo', label: 'How it works', icon: MonitorPlay })
  if (shots.length) tabs.push({ id: 'screens', label: `Screenshots (${shots.length})`, icon: Images })

  const [tab, setTab] = useState<Tab>(tabs[0]?.id ?? 'screens')

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        {tabs.length > 1 ? (
          <div className="flex gap-1 p-1 bg-cream-200 rounded-lg" role="tablist" aria-label="Preview type">
            {tabs.map((t) => {
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'relative flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors',
                    tab === t.id ? 'text-charcoal-900' : 'text-charcoal-700/70 hover:text-charcoal-900'
                  )}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId={`preview-tab-${project.id}`}
                      className="absolute inset-0 bg-white rounded-md shadow-sm"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon size={15} className="relative" />
                  <span className="relative">{t.label}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <span />
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-orange hover:underline"
          >
            Open in new tab <ExternalLink size={14} />
          </a>
        )}
      </div>

      <BrowserFrame
        url={tab === 'live' ? project.liveUrl : project.liveUrl ?? project.githubUrl}
        live={tab === 'live'}
        dark={tab === 'demo'}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === 'live' && preview.embedUrl && (
              <LiveEmbed src={preview.embedUrl} title={`${project.title} live app`} poster={shots[0]?.src} />
            )}
            {tab === 'screens' && <ScreenshotGallery shots={shots} />}
            {tab === 'demo' && (
              <div className="aspect-[16/9]">
                <AirDrawPreview />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </BrowserFrame>

      {preview.note && (
        <p className="mt-3 flex items-start gap-2 text-xs text-charcoal-700/70">
          <Info size={14} className="shrink-0 mt-0.5" /> {preview.note}
        </p>
      )}
    </div>
  )
}

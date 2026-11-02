'use client'

import { Lock } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BrowserFrameProps {
  url?: string
  children: ReactNode
  className?: string
  bodyClassName?: string
  live?: boolean
  dark?: boolean
  actions?: ReactNode
}

/** macOS-style browser window used to present project previews. */
export function BrowserFrame({ url, children, className, bodyClassName, live, dark, actions }: BrowserFrameProps) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '').replace(/\?.*$/, '') : undefined

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden border shadow-[0_30px_80px_-30px_rgba(26,26,26,0.45)]',
        dark ? 'bg-charcoal-900 border-charcoal-800' : 'bg-white border-cream-300',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center gap-3 px-3.5 h-10 border-b',
          dark ? 'bg-charcoal-800 border-charcoal-700' : 'bg-cream-100 border-cream-300'
        )}
      >
        <div className="flex gap-1.5 shrink-0" aria-hidden>
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        {host && (
          <div
            className={cn(
              'flex-1 min-w-0 flex items-center justify-center gap-1.5 h-6 px-3 rounded-md text-[11px] font-medium',
              dark ? 'bg-charcoal-900 text-cream-400' : 'bg-white text-charcoal-700/70 border border-cream-300'
            )}
          >
            <Lock size={10} className="shrink-0" />
            <span className="truncate">{host}</span>
            {live && (
              <span className="relative flex w-2 h-2 ml-1 shrink-0" title="Live">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
              </span>
            )}
          </div>
        )}
        <div className="shrink-0 flex items-center gap-1 min-w-[42px] justify-end">{actions}</div>
      </div>
      <div className={cn('relative', bodyClassName)}>{children}</div>
    </div>
  )
}

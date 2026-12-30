'use client'

import { useEffect, useState } from 'react'
import { Gift, ArrowRight, Sparkles, X } from 'lucide-react'

const dismissalKey = 'portfolio-surprise-dismissed-v2'

export function SurpriseTab() {
  const [visible, setVisible] = useState(false)
  const [atSection, setAtSection] = useState(false)

  useEffect(() => {
    // Shared cards already take visitors directly to their greeting.
    if (window.location.hash === '#good-vibes') return
    try {
      if (sessionStorage.getItem(dismissalKey)) return
    } catch { /* The tab still works when browser storage is unavailable. */ }
    const timer = window.setTimeout(() => setVisible(true), 4000)
    const section = document.getElementById('good-vibes')
    const observer = new IntersectionObserver(([entry]) => setAtSection(entry.isIntersecting), { threshold: 0 })
    if (section) observer.observe(section)
    return () => { window.clearTimeout(timer); observer.disconnect() }
  }, [])

  function dismiss() {
    setVisible(false)
    try { sessionStorage.setItem(dismissalKey, 'true') } catch { /* Dismiss for this page visit. */ }
  }

  function openSurprise() {
    const section = document.getElementById('good-vibes')
    if (!section) return
    dismiss()
    window.history.replaceState(null, '', '#good-vibes')
    section.focus({ preventScroll: true })
    section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
  }

  if (!visible || atSection) return null

  return (
    <aside aria-label="A surprise is waiting for you" className="surprise-invitation fixed bottom-24 left-4 sm:bottom-6 sm:left-6 z-40 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-accent-gold/40 bg-charcoal-900 p-5 text-cream-50 shadow-[0_12px_50px_-12px_rgba(212,101,47,0.5)]">
      <button type="button" onClick={dismiss} aria-label="Dismiss surprise tab" className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-xl text-cream-400 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-gold"><X size={16} /></button>
      <div className="flex items-center gap-3 pr-6">
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-orange text-white"><Gift size={27} className="surprise-gift" /><Sparkles size={13} className="absolute -right-1 -top-1 text-accent-gold" aria-hidden="true" /></span>
        <div><p className="text-[10px] tracking-[0.18em] text-accent-gold">SOMETHING JUST FOR YOU</p><p className="mt-1 font-serif text-xl">Go on, be curious.</p></div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-cream-300">A wish with your name on it.<br />And a secret you can leave behind.</p>
      <button type="button" onClick={openSurprise} className="group mt-4 flex w-full items-center justify-between rounded-xl bg-accent-orange px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold">Unwrap my surprise <ArrowRight size={17} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" /></button>
      <p className="mt-3 text-center text-[10px] tracking-wider text-cream-400">A LITTLE JOY. ONE CLICK AWAY.</p>
    </aside>
  )
}

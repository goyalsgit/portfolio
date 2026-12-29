'use client'

import { useEffect, useState, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, ExternalLink, Mail, Github, FileDown, X, Sparkles } from 'lucide-react'
import { projects, siteConfig, navLinks } from '@/lib/data'
import Link from 'next/link'

interface Command {
  id: string
  label: string
  keywords: string[]
  action: () => void
  icon: typeof Search
}

/** Cmd+K / Ctrl+K command palette for quick navigation */
export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const commands: Command[] = [
    ...navLinks.map((link) => ({
      id: `nav-${link.href}`,
      label: `Go to ${link.label}`,
      keywords: [link.label.toLowerCase(), 'navigate', 'scroll'],
      action: () => {
        setOpen(false)
        const el = document.querySelector(link.href)
        el?.scrollIntoView({ behavior: 'smooth' })
      },
      icon: Search,
    })),
    ...projects.map((p) => ({
      id: `project-${p.id}`,
      label: `View ${p.title}`,
      keywords: [p.title.toLowerCase(), ...p.tags.map((t) => t.toLowerCase()), 'project', 'case study'],
      action: () => {
        setOpen(false)
        window.location.href = `/projects/${p.id}`
      },
      icon: Sparkles,
    })),
    {
      id: 'resume',
      label: 'Download Resume',
      keywords: ['resume', 'cv', 'download', 'pdf'],
      action: () => {
        setOpen(false)
        window.open(siteConfig.resumeUrl, '_blank')
      },
      icon: FileDown,
    },
    {
      id: 'github',
      label: 'Visit GitHub',
      keywords: ['github', 'code', 'repositories'],
      action: () => {
        setOpen(false)
        window.open(siteConfig.social.github, '_blank')
      },
      icon: Github,
    },
    {
      id: 'email',
      label: 'Send Email',
      keywords: ['email', 'contact', 'message'],
      action: () => {
        setOpen(false)
        window.location.href = `mailto:${siteConfig.email}`
      },
      icon: Mail,
    },
    {
      id: 'leetcode',
      label: 'LeetCode Profile',
      keywords: ['leetcode', 'problems', 'rating', 'competitive'],
      action: () => {
        setOpen(false)
        window.open(siteConfig.social.leetcode, '_blank')
      },
      icon: ExternalLink,
    },
  ]

  const filtered = query
    ? commands.filter((cmd) => cmd.keywords.some((kw) => kw.includes(query.toLowerCase())))
    : commands

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !open)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [open])

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
      setQuery('')
    }
  }, [open])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs text-charcoal-700/70 bg-cream-50 border border-cream-300 rounded-md hover:border-charcoal-900 hover:text-charcoal-900 transition-colors"
        aria-label="Open command palette"
      >
        <Search size={12} />
        <span>Quick actions</span>
        <kbd className="px-1.5 py-0.5 text-[10px] bg-cream-200 rounded">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[90] bg-charcoal-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="fixed top-[15%] left-1/2 -translate-x-1/2 z-[100] w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-cream-300">
                <Search size={18} className="text-charcoal-700/50" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-charcoal-700/50"
                />
                <button onClick={() => setOpen(false)} className="p-1 hover:bg-cream-100 rounded" aria-label="Close">
                  <X size={16} />
                </button>
              </div>
              <div className="max-h-[400px] overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-charcoal-700/60">No results found</p>
                ) : (
                  filtered.map((cmd, i) => {
                    const Icon = cmd.icon
                    return (
                      <button
                        key={cmd.id}
                        onClick={cmd.action}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-cream-100 transition-colors text-left"
                      >
                        <Icon size={16} className="text-charcoal-700/60" />
                        <span className="flex-1 text-sm">{cmd.label}</span>
                      </button>
                    )
                  })
                )}
              </div>
              <div className="flex items-center justify-between px-4 py-2 border-t border-cream-300 bg-cream-50 text-[11px] text-charcoal-700/60">
                <span>Navigate with ↑↓, select with ↵</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

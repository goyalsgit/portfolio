'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Share2, Check, Copy, Twitter, Linkedin } from 'lucide-react'

interface ShareButtonProps {
  title: string
  text: string
  url?: string
}

/** Share button with native share on mobile and a copy-link fallback on desktop. */
export function ShareButton({ title, text, url }: ShareButtonProps) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const shareUrl = url ?? (typeof window !== 'undefined' ? window.location.href : '')

  const canShare = typeof navigator !== 'undefined' && navigator.share

  const handleShare = async () => {
    if (canShare) {
      try {
        await navigator.share({ title, text, url: shareUrl })
      } catch {}
    } else {
      setOpen(!open)
    }
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`, '_blank', 'width=550,height=420')
  }

  const shareLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank', 'width=550,height=420')
  }

  return (
    <div className="relative">
      <button
        onClick={handleShare}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-charcoal-700 hover:text-charcoal-900 hover:bg-cream-100 rounded-lg transition-colors"
        aria-label="Share"
      >
        <Share2 size={16} />
        Share
      </button>

      <AnimatePresence>
        {open && !canShare && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              className="absolute right-0 top-full mt-2 z-50 w-48 bg-white border border-cream-300 rounded-lg shadow-xl overflow-hidden"
            >
              <button
                onClick={copyLink}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-cream-100 transition-colors text-left text-sm"
              >
                {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy link'}
              </button>
              <button
                onClick={shareTwitter}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-cream-100 transition-colors text-left text-sm"
              >
                <Twitter size={16} />
                Twitter
              </button>
              <button
                onClick={shareLinkedIn}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-cream-100 transition-colors text-left text-sm"
              >
                <Linkedin size={16} />
                LinkedIn
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

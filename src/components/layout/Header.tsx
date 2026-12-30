'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Gift, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { navLinks, siteConfig } from '@/lib/data'
import { cn } from '@/lib/utils'
import { CommandPalette } from '@/components/interactive/CommandPalette'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Generate the correct href - if not on home page, prepend with /
  const getNavHref = (href: string) => {
    if (isHomePage) {
      return href
    }
    return `/${href}`
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'bg-cream-100/95 backdrop-blur-md border-b border-cream-300 py-3' 
          : 'bg-transparent py-5'
      )}
    >
      <nav className="section-padding flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="text-2xl transition-transform duration-300 group-hover:rotate-45">◈</span>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-wider">DEVANSH GOYAL</span>
            <span className="text-[10px] tracking-widest text-charcoal-700/60">Full-Stack & AI</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={getNavHref(link.href)}
                className={cn('text-xs font-medium tracking-widest transition-colors duration-300 relative group whitespace-nowrap', link.href === '#good-vibes' ? 'surprise-nav inline-flex items-center gap-2 rounded-full border border-accent-orange/30 bg-accent-orange/10 px-3 py-2.5 text-accent-rust hover:bg-accent-orange hover:text-white focus-visible:outline-accent-orange' : 'text-charcoal-700 hover:text-accent-orange')}
              >
                {link.href === '#good-vibes' && <Gift size={15} aria-hidden="true" className="surprise-gift" />}
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <CommandPalette />
          {/* Resume Download Button */}
          <a 
            href={siteConfig.resumeUrl} 
            download="Devansh_Goyal_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm" className="gap-2">
              <Download size={14} />
              RESUME
            </Button>
          </a>
          <Link href={getNavHref('#contact')}>
            <Button variant="primary" size="sm">
              CONTACT ME →
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 hover:bg-cream-200 rounded-sm transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream-100 border-b border-cream-300 overflow-hidden"
          >
            <div className="section-padding py-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={getNavHref(link.href)}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn('flex items-center gap-3 text-lg font-medium tracking-wide py-2 transition-colors', link.href === '#good-vibes' ? 'rounded-xl bg-accent-orange/10 px-4 text-accent-rust' : 'hover:text-accent-orange')}
                  >
                    {link.href === '#good-vibes' && <Gift size={20} aria-hidden="true" />}
                    {link.label}
                    {link.href === '#good-vibes' && <span className="ml-auto text-xs">A gift for you ↗</span>}
                  </Link>
                </motion.div>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-cream-300">
                <a 
                  href={siteConfig.resumeUrl} 
                  download="Devansh_Goyal_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full gap-2">
                    <Download size={14} />
                    DOWNLOAD RESUME
                  </Button>
                </a>
                <Link href={getNavHref('#contact')} onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full">
                    CONTACT ME →
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

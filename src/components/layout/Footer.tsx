'use client'

import Link from 'next/link'
import { siteConfig, navLinks } from '@/lib/data'
import { Github, Linkedin, Mail, Code2 } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-cream-100">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl text-accent-orange">◈</span>
              <span className="font-semibold text-lg">Devansh Goyal</span>
            </div>
            <p className="text-cream-400 text-sm leading-relaxed max-w-xs">
              B.Tech CSE student at LNMIIT. Building intelligent web applications 
              and exploring the intersection of software engineering and ML.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-cream-400 mb-4">NAVIGATION</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-300 hover:text-accent-orange transition-colors"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-cream-400 mb-4">CONNECT</h4>
            <div className="flex gap-3 mb-6">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-charcoal-800 rounded-sm hover:bg-accent-orange transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-charcoal-800 rounded-sm hover:bg-accent-orange transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={siteConfig.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-charcoal-800 rounded-sm hover:bg-accent-orange transition-colors"
                aria-label="LeetCode"
              >
                <Code2 size={20} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="p-2 bg-charcoal-800 rounded-sm hover:bg-accent-orange transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
            <div>
              <p className="text-xs text-cream-400 mb-1">EMAIL</p>
              <a 
                href={`mailto:${siteConfig.email}`}
                className="text-sm hover:text-accent-orange transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-800">
        <div className="section-padding py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream-400">
          <p>© {new Date().getFullYear()} Devansh Goyal. All rights reserved.</p>
          <p>Built with Next.js, Tailwind & ☕</p>
        </div>
      </div>
    </footer>
  )
}

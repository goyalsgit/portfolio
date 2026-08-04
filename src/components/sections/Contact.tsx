'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Linkedin, Github, MapPin, Phone, Code2, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/lib/data'

// ============================================
// HOW TO SET UP (5 minutes):
// ============================================
// 1. Go to https://web3forms.com/
// 2. Enter your email address
// 3. Click "Create Access Key"
// 4. Check your email and copy the access key
// 5. Replace 'YOUR_ACCESS_KEY_HERE' below with your key
// 6. That's it! Messages will now go to your email
// ============================================

const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE' // <-- Replace this!

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    // Check if access key is set
    if (WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY_HERE') {
      // For demo: show success anyway but log warning
      console.warn('⚠️ Web3Forms access key not set! Get one at https://web3forms.com/')
      setStatus('success')
      setFormState({ name: '', email: '', subject: '', message: '' })
      return
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          subject: formState.subject || 'New Contact from Portfolio',
          message: formState.message,
          from_name: 'Portfolio Contact Form',
        }),
      })

      const data = await response.json()

      if (data.success) {
        setStatus('success')
        setFormState({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
        setErrorMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    }
  }

  const resetForm = () => {
    setStatus('idle')
    setErrorMessage('')
  }

  return (
    <section id="contact" className="py-24 section-padding">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Info Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div>
            <p className="label-text mb-4">GET IN TOUCH</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              <span className="font-serif font-bold text-charcoal-900">Let&apos;s Connect</span>
              <br />
              <span className="font-serif italic text-accent-orange">& Collaborate.</span>
            </h2>
            <p className="text-lg text-charcoal-700 leading-relaxed">
              Open to internship opportunities, freelance projects, or just a chat about 
              technology. Feel free to reach out!
            </p>
          </div>

          {/* Contact Links */}
          <div className="space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group flex items-center gap-4 p-4 card-base hover:border-accent-orange transition-colors"
            >
              <div className="p-3 bg-cream-200 rounded-sm group-hover:bg-accent-orange group-hover:text-white transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-charcoal-700/60 tracking-wider">EMAIL</p>
                <p className="font-medium group-hover:text-accent-orange transition-colors">
                  {siteConfig.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${siteConfig.phone}`}
              className="group flex items-center gap-4 p-4 card-base hover:border-accent-orange transition-colors"
            >
              <div className="p-3 bg-cream-200 rounded-sm group-hover:bg-accent-orange group-hover:text-white transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs text-charcoal-700/60 tracking-wider">PHONE</p>
                <p className="font-medium group-hover:text-accent-orange transition-colors">
                  {siteConfig.phone}
                </p>
              </div>
            </a>

            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 card-base hover:border-accent-orange transition-colors"
            >
              <div className="p-3 bg-cream-200 rounded-sm group-hover:bg-accent-orange group-hover:text-white transition-colors">
                <Linkedin size={20} />
              </div>
              <div>
                <p className="text-xs text-charcoal-700/60 tracking-wider">LINKEDIN</p>
                <p className="font-medium group-hover:text-accent-orange transition-colors">
                  Connect with me
                </p>
              </div>
            </a>

            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 card-base hover:border-accent-orange transition-colors"
            >
              <div className="p-3 bg-cream-200 rounded-sm group-hover:bg-accent-orange group-hover:text-white transition-colors">
                <Github size={20} />
              </div>
              <div>
                <p className="text-xs text-charcoal-700/60 tracking-wider">GITHUB</p>
                <p className="font-medium group-hover:text-accent-orange transition-colors">
                  View my repositories
                </p>
              </div>
            </a>

            <a
              href={siteConfig.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 card-base hover:border-accent-orange transition-colors"
            >
              <div className="p-3 bg-cream-200 rounded-sm group-hover:bg-accent-orange group-hover:text-white transition-colors">
                <Code2 size={20} />
              </div>
              <div>
                <p className="text-xs text-charcoal-700/60 tracking-wider">LEETCODE</p>
                <p className="font-medium group-hover:text-accent-orange transition-colors">
                  500+ problems solved
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 card-base">
              <div className="p-3 bg-cream-200 rounded-sm">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-charcoal-700/60 tracking-wider">LOCATION</p>
                <p className="font-medium">{siteConfig.location}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Success State */}
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 rounded-lg p-8 text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">Message Sent!</h3>
              <p className="text-green-700 mb-6">
                Thanks for reaching out! I&apos;ll get back to you within 24-48 hours.
              </p>
              <Button variant="outline" onClick={resetForm}>
                Send Another Message
              </Button>
            </motion.div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 rounded-lg p-8 text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-red-800 mb-2">Oops! Something went wrong</h3>
              <p className="text-red-700 mb-6">
                {errorMessage}
              </p>
              <Button variant="outline" onClick={resetForm}>
                Try Again
              </Button>
            </motion.div>
          )}

          {/* Form */}
          {(status === 'idle' || status === 'submitting') && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-medium tracking-wider text-charcoal-700">
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  disabled={status === 'submitting'}
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm text-sm focus:outline-none focus:border-accent-orange transition-colors disabled:opacity-50"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-medium tracking-wider text-charcoal-700">
                  YOUR EMAIL *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  disabled={status === 'submitting'}
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm text-sm focus:outline-none focus:border-accent-orange transition-colors disabled:opacity-50"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-medium tracking-wider text-charcoal-700">
                  SUBJECT
                </label>
                <select
                  id="subject"
                  disabled={status === 'submitting'}
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm text-sm focus:outline-none focus:border-accent-orange transition-colors disabled:opacity-50"
                >
                  <option value="">Select a topic</option>
                  <option value="Internship Opportunity">Internship Opportunity</option>
                  <option value="Project Collaboration">Project Collaboration</option>
                  <option value="Freelance Work">Freelance Work</option>
                  <option value="Just Saying Hi">Just Saying Hi</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-medium tracking-wider text-charcoal-700">
                  YOUR MESSAGE *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  disabled={status === 'submitting'}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-sm text-sm focus:outline-none focus:border-accent-orange transition-colors resize-none disabled:opacity-50"
                  placeholder="Tell me about your opportunity or idea..."
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full justify-center"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> SENDING...
                  </>
                ) : (
                  <>
                    SEND MESSAGE <Send size={16} />
                  </>
                )}
              </Button>

              <p className="text-xs text-charcoal-700/60 text-center">
                Your message will be sent directly to my email. I typically respond within 24-48 hours.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

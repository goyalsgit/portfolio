'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Sparkles, Send, MessageSquare } from 'lucide-react'
import confetti from 'canvas-confetti'

const STORAGE_KEY = 'portfolio-wish-card-seen'

// Fireworks animation
function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
      alpha: number
      decay: number
    }> = []

    const colors = ['#fbbf24', '#f97316', '#fde047', '#fff']

    // Initial particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.3,
        decay: Math.random() * 0.02 + 0.005,
      })
    }

    // Burst effect every 2 seconds
    const burstInterval = setInterval(() => {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      for (let i = 0; i < 15; i++) {
        const angle = (Math.PI * 2 * i) / 15
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * (Math.random() * 2 + 1),
          vy: Math.sin(angle) * (Math.random() * 2 + 1),
          size: Math.random() * 3 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: Math.random() * 0.02 + 0.01,
        })
      }
    }, 2000)

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, index) => {
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        if (p.alpha <= 0) {
          particles.splice(index, 1)
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: Math.random() * 0.5 + 0.3,
            decay: Math.random() * 0.02 + 0.005,
          })
        }

        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 1
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      clearInterval(burstInterval)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
}

export function ConfessionWishCard() {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<'choice' | 'confession' | 'wish' | 'thankyou'>('choice')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const hasSeenCard = localStorage.getItem(STORAGE_KEY)
    if (!hasSeenCard) {
      const timer = setTimeout(() => {
        setShowButton(true)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleOpen = () => {
    setIsOpen(true)
    setStep('choice')
  }

  const handleClose = () => {
    setIsOpen(false)
    localStorage.setItem(STORAGE_KEY, 'true')
    setShowButton(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setStep('thankyou')

    // Confetti celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f97316', '#fbbf24', '#fde047'],
    })

    setTimeout(() => {
      handleClose()
    }, 3000)
  }

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {showButton && !isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpen}
            className="fixed bottom-6 right-6 z-40 p-4 bg-gradient-to-br from-accent-orange to-gold-400 text-cream-50 rounded-full shadow-2xl hover:shadow-accent-orange/50 transition-all"
            aria-label="Open wish card"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart size={28} fill="currentColor" />
            </motion.div>
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal-900/70 backdrop-blur-md z-50"
              onClick={handleClose}
            />

            {/* Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="relative w-full max-w-lg bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f1e] rounded-2xl shadow-2xl border border-gold-400/20 overflow-hidden pointer-events-auto">
                {/* Fireworks */}
                <FireworksCanvas />

                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-charcoal-900/80 hover:bg-charcoal-800 transition-colors z-10 backdrop-blur-sm"
                  aria-label="Close"
                >
                  <X size={18} className="text-gold-400" />
                </button>

                <div className="relative p-8">
                  {/* Step 1: Choice */}
                  {step === 'choice' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center space-y-8"
                    >
                      <div>
                        <div className="text-xs tracking-[0.3em] text-gold-400/60 font-light mb-6">
                          NEW YEAR 2027
                        </div>
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-6xl mb-4"
                        >
                          ✨
                        </motion.div>
                        <h2 className="font-serif text-3xl font-bold text-gold-400 mb-4">
                          What brings you here?
                        </h2>
                        <p className="text-cream-100/60 text-sm">
                          Share your thoughts or send a New Year wish
                        </p>
                      </div>

                      <div className="flex flex-col gap-3">
                        <button
                          onClick={() => setStep('confession')}
                          className="px-6 py-4 bg-gradient-to-r from-accent-orange/20 to-gold-400/20 border border-accent-orange/40 text-cream-100 rounded-lg hover:border-accent-orange transition-all flex items-center justify-center gap-3 group"
                        >
                          <MessageSquare size={20} className="text-accent-orange group-hover:scale-110 transition-transform" />
                          <span className="font-medium">Drop a Confession</span>
                        </button>
                        <button
                          onClick={() => setStep('wish')}
                          className="px-6 py-4 bg-gradient-to-r from-gold-400/20 to-gold-300/20 border border-gold-400/40 text-cream-100 rounded-lg hover:border-gold-400 transition-all flex items-center justify-center gap-3 group"
                        >
                          <Sparkles size={20} className="text-gold-400 group-hover:scale-110 transition-transform" />
                          <span className="font-medium">Send a Wish</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Confession */}
                  {step === 'confession' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="text-center">
                        <div className="text-xs tracking-[0.3em] text-gold-400/60 font-light mb-6">
                          ANONYMOUS CONFESSION
                        </div>
                        <div className="text-5xl mb-4">🤫</div>
                        <h2 className="font-serif text-2xl font-bold text-gold-400 mb-2">
                          Your Secret is Safe
                        </h2>
                        <p className="text-sm text-cream-100/60">
                          Share anything on your mind. It's completely anonymous.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Write your confession..."
                          rows={5}
                          required
                          className="w-full px-4 py-3 bg-charcoal-900/50 border border-gold-400/30 rounded-lg focus:border-gold-400 focus:outline-none transition-colors text-cream-100 placeholder:text-cream-100/40 resize-none backdrop-blur-sm"
                        />

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setStep('choice')}
                            className="flex-1 px-4 py-3 bg-charcoal-900/50 text-gold-400 border border-gold-400/30 rounded-lg font-medium hover:bg-charcoal-900/70 transition-colors"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={!message.trim() || isSubmitting}
                            className="flex-1 px-4 py-3 bg-gold-400 text-charcoal-900 rounded-lg font-medium hover:bg-gold-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? (
                              <>
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                  className="w-4 h-4 border-2 border-charcoal-900 border-t-transparent rounded-full"
                                />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send size={16} />
                                Send Anonymously
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* Step 3: Wish */}
                  {step === 'wish' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="text-center">
                        <div className="text-xs tracking-[0.3em] text-gold-400/60 font-light mb-6">
                          NEW YEAR 2027
                        </div>
                        <div className="text-5xl mb-4">🎊</div>
                        <h2 className="font-serif text-2xl font-bold text-gold-400 mb-2">
                          Send Your Wishes
                        </h2>
                        <p className="text-sm text-cream-100/60">
                          Share your New Year blessings and good vibes
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name (optional)"
                          className="w-full px-4 py-3 bg-charcoal-900/50 border border-gold-400/30 rounded-lg focus:border-gold-400 focus:outline-none transition-colors text-cream-100 placeholder:text-cream-100/40 backdrop-blur-sm"
                        />

                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Your New Year wishes..."
                          rows={4}
                          required
                          className="w-full px-4 py-3 bg-charcoal-900/50 border border-gold-400/30 rounded-lg focus:border-gold-400 focus:outline-none transition-colors text-cream-100 placeholder:text-cream-100/40 resize-none backdrop-blur-sm"
                        />

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setStep('choice')}
                            className="flex-1 px-4 py-3 bg-charcoal-900/50 text-gold-400 border border-gold-400/30 rounded-lg font-medium hover:bg-charcoal-900/70 transition-colors"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={!message.trim() || isSubmitting}
                            className="flex-1 px-4 py-3 bg-gold-400 text-charcoal-900 rounded-lg font-medium hover:bg-gold-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? (
                              <>
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                  className="w-4 h-4 border-2 border-charcoal-900 border-t-transparent rounded-full"
                                />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Heart size={16} />
                                Send Wish
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* Step 4: Thank You */}
                  {step === 'thankyou' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center space-y-6 py-8"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, ease: 'linear' }}
                        className="text-7xl"
                      >
                        ✨
                      </motion.div>
                      <div>
                        <h2 className="font-serif text-3xl font-bold text-gold-400 mb-4">
                          Thank You! 🎉
                        </h2>
                        <p className="text-cream-100/80">
                          Your message means a lot. Wishing you an amazing 2027!
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowUpRight, Check, Copy, Gift, Loader2, Send, ShieldCheck, Sparkles } from 'lucide-react'
import confetti from 'canvas-confetti'

const wishes = {
  'Big dreams': 'May your wildest ideas turn into beautiful beginnings, your courage grow louder, and your next chapter surprise you in the best ways.',
  'Fresh starts': 'Here’s to leaving the heavy things behind, finding your own rhythm, and making room for little joys and brand-new beginnings.',
  'Good vibes': 'Wishing you spontaneous adventures, people who feel like sunshine, and a whole year of moments worth keeping.',
}
type Vibe = keyof typeof wishes

export function Celebration() {
  const [tab, setTab] = useState<'greeting' | 'confession'>('greeting')
  const [name, setName] = useState('')
  const [vibe, setVibe] = useState<Vibe>('Big dreams')
  const [year, setYear] = useState(2027)
  const [opened, setOpened] = useState(false)
  const [notice, setNotice] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const busy = useRef(false)
  const lastSent = useRef(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const now = new Date()
    setYear(now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear())
    const params = new URLSearchParams(window.location.search)
    const recipient = params.get('to')
    const mood = params.get('vibe')
    if (recipient) { setName(recipient.slice(0, 40)); setOpened(true) }
    if (mood && Object.prototype.hasOwnProperty.call(wishes, mood)) setVibe(mood as Vibe)
  }, [])

  function openCard(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) return
    setOpened(true)
    setNotice('')
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.65 }, colors: ['#D4652F', '#D4A82F', '#FAF8F5'], disableForReducedMotion: true })
  }

  async function shareCard() {
    try {
      const url = new URL(window.location.href)
      url.search = ''
      url.searchParams.set('to', name.trim())
      url.searchParams.set('vibe', vibe)
      url.hash = 'good-vibes'
      await navigator.clipboard.writeText(url.toString())
      setNotice('Card link copied. Send a little joy!')
    } catch { setNotice('Could not copy the link. Please allow clipboard access and try again.') }
  }

  async function sendConfession(event: FormEvent) {
    event.preventDefault()
    if (busy.current) return
    const text = message.trim()
    if (text.length < 10 || text.length > 2000) { setError('Write between 10 and 2,000 characters.'); setStatus('error'); return }
    if (Date.now() - lastSent.current < 60000) { setError('Give it a minute before sending another note.'); setStatus('error'); return }
    if (botcheck) { setError('Unable to send this note. Please reload and try again.'); setStatus('error'); return }
    busy.current = true
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: '90af81cc-cb20-4582-8e3c-4690b67e7400', subject: 'Anonymous confession from portfolio', from_name: 'Portfolio Confession Box', message: text }),
        signal: AbortSignal.timeout(20000),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error('Submission failed')
      lastSent.current = Date.now()
      setMessage('')
      setStatus('success')
    } catch { setStatus('error'); setError('Your note could not be sent. Your text is still here; please try again.') }
    finally { busy.current = false }
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index
    setTab(next === 0 ? 'greeting' : 'confession')
    tabs.current[next]?.focus()
  }

  return (
    <section id="good-vibes" tabIndex={-1} className="section-padding py-24 scroll-mt-24 focus:outline-none">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label-text mb-4">A LITTLE CORNER OF THE INTERNET</p>
          <h2 className="text-4xl md:text-6xl font-serif font-bold">More joy. <span className="title-italic">Less filter.</span></h2>
          <p className="mt-4 text-charcoal-700">A fresh chapter, a little magic, and a place to say what’s on your mind.</p>
        </div>
        <Sparkles className="text-accent-orange hidden md:block" size={40} aria-hidden="true" />
      </div>
      <div role="tablist" aria-label="Good vibes" className="inline-flex flex-wrap gap-2 rounded-full border border-cream-300 bg-cream-200 p-1.5 mb-8">
        {(['greeting', 'confession'] as const).map((item, index) => (
          <button key={item} ref={el => { tabs.current[index] = el }} id={`${item}-tab`} role="tab" aria-selected={tab === item} aria-controls={`${item}-panel`} tabIndex={tab === item ? 0 : -1} onKeyDown={e => moveTab(e, index)} onClick={() => setTab(item)} className={`flex items-center gap-2 rounded-full px-4 sm:px-6 py-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-orange ${tab === item ? 'bg-charcoal-900 text-cream-50 shadow-sm' : 'text-charcoal-700 hover:bg-cream-50'}`}>
            {item === 'greeting' ? <Gift size={16} /> : <ShieldCheck size={16} />}
            {item === 'greeting' ? 'New Year card' : 'Anonymous confession'}
          </button>
        ))}
      </div>
      <div id="greeting-panel" role="tabpanel" aria-labelledby="greeting-tab" hidden={tab !== 'greeting'}>
        <div className="grid lg:grid-cols-5 border border-cream-300 rounded-2xl overflow-hidden">
          <form onSubmit={openCard} className="lg:col-span-2 bg-cream-50 p-6 md:p-10 space-y-6">
            <p className="label-text text-accent-orange">MADE FOR YOU, WITH GOOD ENERGY</p>
            <h3 className="font-serif text-3xl">Your year. Your greeting.</h3>
            <p className="text-sm text-charcoal-700 leading-relaxed">Make a little keepsake for yourself or someone who deserves a smile.</p>
            <div><label htmlFor="card-name" className="block text-xs tracking-widest mb-2">WHO’S THE LUCKY ONE?</label><input id="card-name" required maxLength={40} value={name} onChange={e => { setName(e.target.value); setOpened(false); setNotice('') }} placeholder="Your name or a friend’s" className="w-full border border-cream-300 bg-cream-100 rounded-lg p-3 focus:outline-accent-orange" /></div>
            <fieldset><legend className="text-xs tracking-widest mb-3">PICK THE ENERGY</legend><div className="flex flex-wrap gap-2">{(Object.keys(wishes) as Vibe[]).map(item => <label key={item} className={`cursor-pointer rounded-full border px-3 py-2 text-xs has-[:focus-visible]:outline has-[:focus-visible]:outline-2 ${vibe === item ? 'border-accent-orange bg-accent-orange/10 text-accent-rust' : 'border-cream-300'}`}><input className="sr-only" type="radio" name="vibe" value={item} checked={vibe === item} onChange={() => { setVibe(item); setNotice('') }} />{item}</label>)}</div></fieldset>
            <button className="btn-primary rounded-lg w-full justify-center" type="submit">Unwrap my greeting <ArrowUpRight size={17} /></button>
          </form>
          <div className="lg:col-span-3 relative isolate overflow-hidden bg-charcoal-900 text-cream-50 p-8 md:p-14 flex flex-col justify-between min-h-[460px]" aria-live="polite">
            <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border-[40px] border-accent-orange/20" />
            <div className="flex justify-between items-center text-xs tracking-[0.25em] text-cream-400"><span>A NEW CHAPTER AWAITS</span><Sparkles size={20} className="text-accent-gold" /></div>
            <div className="py-8"><p className="text-accent-gold text-sm mb-4">{opened ? `Dear ${name.trim()},` : 'Something wonderful is on its way.'}</p><p className="font-serif text-5xl md:text-7xl leading-tight">Hello, <span className="italic text-accent-orange">{year}.</span></p><p className="mt-6 text-cream-300 leading-relaxed max-w-md">{opened ? wishes[vibe] : '365 new days. A thousand little possibilities. One greeting with your name on it.'}</p></div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5"><span className="text-xs text-cream-400">With good wishes, Devansh ↗</span>{opened && <button type="button" onClick={shareCard} className="flex items-center gap-2 text-sm text-accent-gold hover:text-white"><Copy size={15} /> Copy card link</button>}</div>
            <p role="status" className="text-xs text-accent-gold mt-3">{notice}</p>
          </div>
        </div>
      </div>
      <div id="confession-panel" role="tabpanel" aria-labelledby="confession-tab" hidden={tab !== 'confession'}>
        <div className="grid lg:grid-cols-2 rounded-2xl border border-cream-300 overflow-hidden bg-cream-50">
          <div className="bg-charcoal-900 text-cream-50 p-8 md:p-12"><ShieldCheck size={36} className="text-accent-orange mb-8" /><p className="text-xs tracking-[0.2em] text-accent-gold mb-4">NO NAME. JUST YOUR WORDS.</p><h3 className="font-serif text-4xl md:text-5xl leading-tight">Some things are easier<br /><span className="italic text-accent-orange">left unsigned.</span></h3><p className="text-cream-300 mt-6 leading-relaxed">A secret, a kind thought, a funny story, or something you’ve always wanted to say. Leave a private note for Devansh.</p><p className="mt-10 text-xs leading-relaxed text-cream-400">No name, email, or account required. Notes go to Devansh’s inbox via Web3Forms and aren’t published here. The service may process technical data; complete anonymity isn’t guaranteed. Avoid identifying details.</p></div>
          <div className="p-6 md:p-10">
            {status === 'success' ? <div role="status" className="h-full min-h-80 flex flex-col items-center justify-center text-center gap-5"><Check size={40} className="text-accent-green" /><h4 className="font-serif text-3xl">A little lighter, maybe?</h4><p className="text-charcoal-700">Your unsigned note has been sent to Devansh.</p><button type="button" onClick={() => setStatus('idle')} className="btn-outline rounded-lg">Write another note</button></div> : <form onSubmit={sendConfession} className="space-y-5">
              <label htmlFor="confession" className="block text-xs tracking-widest">GET IT OFF YOUR CHEST</label>
              <textarea id="confession" required minLength={10} maxLength={2000} rows={8} value={message} onChange={e => setMessage(e.target.value)} disabled={status === 'sending'} placeholder="Okay, so here’s the thing…" aria-describedby="confession-count confession-error" className="w-full bg-cream-100 border border-cream-300 rounded-lg p-4 resize-y focus:outline-accent-orange disabled:opacity-60" />
              <input aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" name="botcheck" value={botcheck} onChange={e => setBotcheck(e.target.value)} />
              <div id="confession-count" className="flex justify-between gap-3 text-xs text-charcoal-700"><span>Be kind. Keep personal details private.</span><span>{message.length}/2,000</span></div>
              <p id="confession-error" role="alert" className="text-sm text-accent-rust">{error}</p>
              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center rounded-lg disabled:opacity-60">{status === 'sending' ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send unsigned <Send size={16} /></>}</button>
            </form>}
          </div>
        </div>
      </div>
    </section>
  )
}

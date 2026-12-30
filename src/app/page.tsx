'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { StatsTicker } from '@/components/sections/StatsTicker'
import { Manifesto } from '@/components/sections/Manifesto'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { Achievements } from '@/components/sections/Achievements'
import { Contact } from '@/components/sections/Contact'
import { ChatWidget } from '@/components/ChatWidget'
import { ScrollProgressTracker } from '@/components/interactive/ScrollProgress'
import { ConfessionWishCard } from '@/components/interactive/ConfessionWishCard'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsTicker />
        <Manifesto />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <ScrollProgressTracker />
      <ConfessionWishCard />
    </>
  )
}

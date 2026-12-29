'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Github,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { projects } from '@/lib/data'
import { Reveal, SplitText, EASE } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'
import { ProjectPreview, ProjectCardPreview } from '@/components/preview/ProjectPreview'
import { ShareButton } from '@/components/interactive/ShareButton'

export default function ProjectPage() {
  const params = useParams()
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-32 section-padding bg-cream-100">
          <div className="text-center py-20">
            <h1 className="text-6xl font-serif font-bold text-charcoal-900 mb-4">404</h1>
            <p className="text-xl text-charcoal-700 mb-8">Project not found</p>
            <Link href="/#projects">
              <Button variant="primary">
                <ArrowLeft size={16} /> Back to Projects
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const otherProjects = projects.filter((p) => p.id !== project.id)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-100">
        {/* Hero */}
        <section className="relative pt-32 pb-12 section-padding overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
            style={{ background: project.accentColor }}
          />
          <div className="relative max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm text-charcoal-700 hover:text-accent-orange transition-colors mb-8 group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to all projects
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <span className="px-3 py-1 bg-charcoal-900 text-cream-50 text-xs font-medium tracking-wider rounded-sm">{project.type}</span>
              <span className="px-3 py-1 bg-cream-200 text-charcoal-700 text-xs font-medium tracking-wider rounded-sm flex items-center gap-1">
                <Calendar size={12} /> {project.period}
              </span>
              <span className="px-3 py-1 text-xs font-semibold tracking-wider rounded-sm text-white" style={{ background: project.accentColor }}>
                {project.status.toUpperCase()}
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-charcoal-900 leading-[1.05]">
              <SplitText text={project.title} />
            </h1>
            <p className="font-serif italic text-2xl md:text-3xl text-accent-orange mt-2 mb-6">
              <SplitText text={project.subtitle} delay={0.2} stagger={0.03} />
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
              className="grid lg:grid-cols-[1fr_auto] gap-8 items-end"
            >
              <p className="text-lg md:text-xl text-charcoal-700 leading-relaxed max-w-3xl">{project.excerpt}</p>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" className="gap-2">
                      <Play size={16} /> Live Demo
                    </Button>
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2">
                      <Github size={16} /> View Code
                    </Button>
                  </a>
                )}
                <ShareButton title={project.title} text={`Check out ${project.title}: ${project.subtitle}`} />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Preview */}
        <section className="pb-16 section-padding">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
            className="max-w-6xl mx-auto"
          >
            <ProjectPreview project={project} />
          </motion.div>
        </section>

        {/* Metrics */}
        <section className="py-14 section-padding bg-charcoal-900 text-cream-100">
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
            {project.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.08} className="text-center lg:text-left">
                {m.before ? (
                  <p className="text-sm text-cream-400 mb-1 tabular-nums">
                    <span className="line-through">{m.before}</span> <ArrowRight size={12} className="inline" />
                  </p>
                ) : (
                  <p className="text-sm text-cream-400 mb-1">&nbsp;</p>
                )}
                <p className="text-4xl md:text-5xl font-bold tabular-nums text-accent-orange">
                  <CountUp value={m.value} />
                </p>
                <p className="text-sm text-cream-300 mt-2">{m.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* What I built (resume bullets) */}
        <section className="py-20 section-padding">
          <div className="max-w-6xl mx-auto">
            <Reveal className="mb-12">
              <p className="label-text mb-3">WHAT I BUILT</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900">Highlights</h2>
            </Reveal>
            <div className="grid md:grid-cols-2 gap-5">
              {project.highlights.map((h, i) => (
                <Reveal key={h.label} delay={(i % 2) * 0.08}>
                  <div className="group h-full bg-cream-50 border border-cream-300 rounded-xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:border-accent-orange/40">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white transition-transform duration-500 group-hover:scale-110"
                        style={{ background: project.accentColor }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg font-semibold text-charcoal-900">{h.label}</h3>
                    </div>
                    <p className="text-charcoal-700 leading-relaxed">{h.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="py-16 section-padding bg-cream-50">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            <Reveal direction="right" className="bg-cream-100 border border-cream-300 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                  <Lightbulb size={24} />
                </div>
                <h2 className="text-2xl font-serif font-bold text-charcoal-900">The Problem</h2>
              </div>
              <p className="text-charcoal-700 leading-relaxed">{project.problem}</p>
            </Reveal>
            <Reveal direction="left" className="bg-cream-100 border border-cream-300 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                  <Wrench size={24} />
                </div>
                <h2 className="text-2xl font-serif font-bold text-charcoal-900">The Solution</h2>
              </div>
              <p className="text-charcoal-700 leading-relaxed">{project.solution}</p>
            </Reveal>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 section-padding">
          <div className="max-w-6xl mx-auto">
            <Reveal className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="text-accent-orange" size={28} />
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900">Key Features</h2>
              </div>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.features.map((feature, index) => (
                <Reveal key={feature} delay={(index % 3) * 0.06}>
                  <div className="h-full flex gap-3 bg-cream-50 border border-cream-300 rounded-xl p-5 hover:border-accent-orange hover:shadow-md transition-all duration-300 group">
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-accent-orange transition-transform group-hover:scale-110" />
                    <p className="text-charcoal-700 group-hover:text-charcoal-900 transition-colors">{feature}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-16 section-padding bg-charcoal-900 text-cream-100">
          <div className="max-w-6xl mx-auto">
            <Reveal className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Layers className="text-accent-orange" size={28} />
                <h2 className="text-3xl md:text-4xl font-serif font-bold">Tech Stack</h2>
              </div>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.techDetails.map((tech, index) => (
                <Reveal key={tech.name} delay={(index % 3) * 0.08}>
                  <div className="h-full bg-charcoal-800 rounded-xl p-6 hover:bg-charcoal-700 transition-colors duration-300 group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">{tech.icon}</span>
                      <h3 className="text-lg font-semibold text-cream-100 group-hover:text-accent-orange transition-colors">{tech.name}</h3>
                    </div>
                    <p className="text-cream-400 text-sm leading-relaxed">{tech.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Flow / timeline */}
        {project.timeline && (
          <section className="py-20 section-padding">
            <div className="max-w-4xl mx-auto">
              <Reveal className="text-center mb-14">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Clock className="text-accent-orange" size={28} />
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900">{project.timelineTitle ?? 'Development Journey'}</h2>
                </div>
                {project.timelineSubtitle && <p className="text-charcoal-700">{project.timelineSubtitle}</p>}
              </Reveal>

              <div className="relative">
                <motion.div
                  aria-hidden
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.6, ease: EASE }}
                  className="absolute left-8 top-0 bottom-0 w-0.5 origin-top"
                  style={{ background: `linear-gradient(${project.accentColor}, transparent)` }}
                />
                {project.timeline.map((phase, index) => (
                  <Reveal key={phase.phase} direction="right" delay={index * 0.08} className="relative flex gap-6 mb-8 last:mb-0">
                    <div
                      className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-lg"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {index + 1}
                    </div>
                    <div className="bg-cream-50 border border-cream-300 rounded-xl p-6 flex-1 transition-shadow duration-300 hover:shadow-md">
                      <h3 className="text-lg font-semibold text-charcoal-900 mb-1">{phase.phase}</h3>
                      <p className="text-charcoal-700">{phase.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tags */}
        <section className="py-12 section-padding bg-cream-50">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-sm font-semibold text-charcoal-700 tracking-wider mb-4">TECHNOLOGIES USED</h3>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span key={tag} className="px-4 py-2 bg-cream-100 border border-cream-300 text-charcoal-900 text-sm font-medium rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* More projects */}
        <section className="py-16 section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif font-bold text-charcoal-900">More Projects</h2>
              <Link href="/#projects" className="text-sm text-accent-orange hover:underline flex items-center gap-1">
                View all <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {otherProjects.map((p, index) => (
                <Reveal key={p.id} delay={index * 0.1}>
                  <MoreProjectCard id={p.id} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function MoreProjectCard({ id }: { id: string }) {
  const p = projects.find((x) => x.id === id)!
  return (
    <Link href={`/projects/${p.id}`} className="group block">
      <div className="transition-transform duration-500 group-hover:-translate-y-1">
        <ProjectCardPreview project={p} hovered={false} />
      </div>
      <div className="pt-5">
        <p className="text-xs text-charcoal-700/60 tracking-wider mb-1">{p.type}</p>
        <h3 className="text-xl font-semibold text-charcoal-900 group-hover:text-accent-orange transition-colors flex items-center gap-1">
          {p.title} <ArrowUpRight size={18} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </h3>
        <p className="text-sm text-charcoal-700 line-clamp-2">{p.excerpt}</p>
      </div>
    </Link>
  )
}

'use client'

import { useState, type MouseEvent } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Calendar, Github } from 'lucide-react'
import { projects, type Project } from '@/lib/data'
import { Reveal, SplitText } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'
import { ProjectCardPreview } from '@/components/preview/ProjectPreview'
import { cn } from '@/lib/utils'

export function Projects() {
  return (
    <section id="projects" className="py-24 section-padding bg-cream-50 overflow-hidden">
      <div className="max-w-3xl mb-20">
        <Reveal as="p" className="label-text mb-4">MY WORK</Reveal>
        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
          <SplitText text="Projects" className="font-serif font-bold text-charcoal-900" />{' '}
          <SplitText text="& Builds." className="font-serif italic text-accent-orange" delay={0.15} />
        </h2>
        <Reveal as="p" delay={0.2} className="text-lg text-charcoal-700 leading-relaxed">
          Three projects, each tested with real numbers: a booking platform that survives a 100-way race,
          an AI copilot that cites its evidence, and a model that reads handwriting drawn in the air.
        </Reveal>
      </div>

      <div className="space-y-28 lg:space-y-36">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

function StatusPill({ status }: { status: Project['status'] }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider',
        status === 'Live' && 'bg-green-100 text-green-700',
        status === 'In progress' && 'bg-amber-100 text-amber-700',
        status === 'Completed' && 'bg-purple-100 text-purple-700'
      )}
    >
      <span className="relative flex w-1.5 h-1.5">
        {status !== 'Completed' && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-60 animate-ping" />
        )}
        <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-current" />
      </span>
      {status.toUpperCase()}
    </span>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false)
  const reversed = index % 2 === 1

  // Subtle 3D tilt that follows the cursor
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 20 })

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
    setHovered(false)
  }

  return (
    <article className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* Preview */}
      <Reveal direction={reversed ? 'left' : 'right'} className={cn('lg:col-span-7', reversed && 'lg:order-2')}>
        <Link href={`/projects/${project.id}`} aria-label={`${project.title} case study`} className="block">
          <motion.div
            onMouseMove={onMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={onLeave}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className="relative"
          >
            <div
              aria-hidden
              className={cn(
                'absolute -inset-8 rounded-[2rem] blur-3xl transition-opacity duration-700',
                hovered ? 'opacity-30' : 'opacity-10'
              )}
              style={{ background: `radial-gradient(circle at 50% 50%, ${project.accentColor}, transparent 70%)` }}
            />
            <div className="relative">
              <ProjectCardPreview project={project} hovered={hovered} />
            </div>
            <span
              className={cn(
                'absolute -bottom-4 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-900 text-cream-50 text-xs font-medium shadow-xl transition-all duration-500',
                hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              )}
            >
              View case study <ArrowRight size={14} />
            </span>
          </motion.div>
        </Link>
      </Reveal>

      {/* Info */}
      <div className={cn('lg:col-span-5', reversed && 'lg:order-1')}>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-serif text-4xl font-bold text-cream-400">{String(index + 1).padStart(2, '0')}</span>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-charcoal-700/70">{project.type}</span>
            <StatusPill status={project.status} />
          </div>

          <h3 className="font-serif font-bold text-4xl md:text-5xl text-charcoal-900 leading-tight">{project.title}</h3>
          <p className="font-serif italic text-xl text-accent-orange mt-1 mb-3">{project.subtitle}</p>
          <p className="flex items-center gap-1.5 text-xs tracking-wider text-charcoal-700/60 mb-5">
            <Calendar size={12} /> {project.period}
          </p>

          <p className="text-charcoal-700 leading-relaxed mb-6">{project.excerpt}</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {project.metrics.slice(0, 4).map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-lg bg-white border border-cream-300 transition-colors duration-300 hover:border-accent-orange/50"
              >
                <p className="text-xl font-bold tabular-nums" style={{ color: project.accentColor }}>
                  {m.before && <span className="text-sm font-medium text-charcoal-700/50 line-through mr-1.5">{m.before}</span>}
                  <CountUp value={m.value} />
                </p>
                <p className="text-[11px] leading-snug text-charcoal-700 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.tags.slice(0, 6).map((tag) => (
              <span key={tag} className="px-2 py-1 bg-cream-200 text-xs font-medium text-charcoal-700 rounded-sm">
                {tag}
              </span>
            ))}
            {project.tags.length > 6 && (
              <span className="px-2 py-1 text-xs font-medium text-charcoal-700/60">+{project.tags.length - 6} more</span>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/projects/${project.id}`}
              className="group inline-flex items-center gap-2 px-5 py-3 bg-charcoal-900 text-cream-50 text-sm font-medium transition-all duration-300 hover:bg-accent-orange hover:gap-3"
            >
              Case study <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 border-2 border-charcoal-900 text-charcoal-900 text-sm font-medium transition-all duration-300 hover:bg-charcoal-900 hover:text-cream-50"
              >
                Live demo <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-charcoal-900 hover:text-accent-orange transition-colors"
              >
                <Github size={18} /> Code
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  )
}

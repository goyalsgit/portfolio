'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  Calendar, 
  User,
  Lightbulb,
  Wrench,
  Sparkles,
  Clock,
  BarChart3,
  ChevronRight,
  Play,
  Code2,
  Layers
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { projects } from '@/lib/data'

export default function ProjectPage() {
  const params = useParams()
  const project = projects.find(p => p.id === params.id)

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

  const otherProjects = projects.filter(p => p.id !== project.id).slice(0, 2)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-100">
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 section-padding">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm text-charcoal-700 hover:text-accent-orange transition-colors mb-8 group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
                Back to all projects
              </Link>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Project Info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-charcoal-900 text-cream-50 text-xs font-medium tracking-wider rounded-sm">
                    {project.type}
                  </span>
                  <span className="px-3 py-1 bg-cream-200 text-charcoal-700 text-xs font-medium tracking-wider rounded-sm flex items-center gap-1">
                    <Calendar size={12} /> {project.year}
                  </span>
                  {project.role && (
                    <span className="px-3 py-1 bg-accent-orange/10 text-accent-orange text-xs font-medium tracking-wider rounded-sm flex items-center gap-1">
                      <User size={12} /> {project.role}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal-900 mb-6 leading-tight">
                  {project.title}
                </h1>

                {/* Excerpt */}
                <p className="text-xl text-charcoal-700 leading-relaxed mb-8">
                  {project.excerpt}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  {project.liveUrl && project.liveUrl !== '#' && (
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
                </div>
              </motion.div>

              {/* Right: Visual Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative"
              >
                {/* Main Preview Card */}
                <div 
                  className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${project.accentColor} 0%, ${project.accentColor}dd 50%, ${project.accentColor}99 100%)` 
                  }}
                >
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Animated circles */}
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute -inset-8 rounded-full border-2 border-white/20"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        className="absolute -inset-4 rounded-full border-2 border-white/30"
                      />
                      
                      {/* Center Icon */}
                      <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                        <Code2 className="w-12 h-12 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Floating tech badges */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-6 left-6 px-3 py-2 bg-white/90 rounded-md shadow-lg text-sm font-medium text-charcoal-900"
                  >
                    {project.tags[0]}
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-6 right-6 px-3 py-2 bg-white/90 rounded-md shadow-lg text-sm font-medium text-charcoal-900"
                  >
                    {project.tags[1]}
                  </motion.div>

                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                    className="absolute top-1/2 right-6 px-3 py-2 bg-white/90 rounded-md shadow-lg text-sm font-medium text-charcoal-900"
                  >
                    {project.tags[2]}
                  </motion.div>
                </div>

                {/* Stats Cards */}
                {project.metrics && (
                  <div className="absolute -bottom-6 left-6 right-6 flex gap-3">
                    {project.metrics.map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex-1 bg-cream-50 border border-cream-300 rounded-md p-3 shadow-lg text-center"
                      >
                        <p className="text-2xl font-bold text-accent-orange">{metric.value}</p>
                        <p className="text-xs text-charcoal-700">{metric.label}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem & Solution Section */}
        <section className="py-16 section-padding bg-cream-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Problem */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-cream-100 border border-cream-300 rounded-lg p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                    <Lightbulb size={24} />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-charcoal-900">The Problem</h2>
                </div>
                <p className="text-charcoal-700 leading-relaxed">
                  {project.problem}
                </p>
              </motion.div>

              {/* Solution */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-cream-100 border border-cream-300 rounded-lg p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <Wrench size={24} />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-charcoal-900">The Solution</h2>
                </div>
                <p className="text-charcoal-700 leading-relaxed">
                  {project.solution}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 section-padding">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="text-accent-orange" size={28} />
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900">Key Features</h2>
              </div>
              <p className="text-charcoal-700">What makes this project special</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-cream-50 border border-cream-300 rounded-lg p-5 hover:border-accent-orange hover:shadow-md transition-all group"
                >
                  <p className="text-charcoal-700 group-hover:text-charcoal-900 transition-colors">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-16 section-padding bg-charcoal-900 text-cream-100">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Layers className="text-accent-orange" size={28} />
                <h2 className="text-3xl md:text-4xl font-serif font-bold">Tech Stack</h2>
              </div>
              <p className="text-cream-400">Technologies powering this project</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.techDetails.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-charcoal-800 rounded-lg p-6 hover:bg-charcoal-700 transition-colors group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{tech.icon}</span>
                    <h3 className="text-lg font-semibold text-cream-100 group-hover:text-accent-orange transition-colors">
                      {tech.name}
                    </h3>
                  </div>
                  <p className="text-cream-400 text-sm leading-relaxed">
                    {tech.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Timeline */}
        {project.timeline && (
          <section className="py-16 section-padding">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Clock className="text-accent-orange" size={28} />
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900">Development Journey</h2>
                </div>
                <p className="text-charcoal-700">How this project came to life</p>
              </motion.div>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-cream-300" />

                {project.timeline.map((phase, index) => (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative flex gap-6 mb-8 last:mb-0"
                  >
                    {/* Timeline dot */}
                    <div 
                      className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {index + 1}
                    </div>
                    
                    {/* Content */}
                    <div className="bg-cream-50 border border-cream-300 rounded-lg p-6 flex-1">
                      <h3 className="text-lg font-semibold text-charcoal-900 mb-2">{phase.phase}</h3>
                      <p className="text-charcoal-700">{phase.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tags Section */}
        <section className="py-12 section-padding bg-cream-50">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-sm font-semibold text-charcoal-700 tracking-wider mb-4">TECHNOLOGIES USED</h3>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-cream-100 border border-cream-300 text-charcoal-900 text-sm font-medium rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* More Projects Section */}
        <section className="py-16 section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif font-bold text-charcoal-900">More Projects</h2>
              <Link href="/#projects" className="text-sm text-accent-orange hover:underline flex items-center gap-1">
                View all <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((p, index) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/projects/${p.id}`}
                    className="group block bg-cream-50 border border-cream-300 rounded-lg overflow-hidden hover:shadow-lg transition-all"
                  >
                    {/* Preview */}
                    <div 
                      className="aspect-[16/9] flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${p.accentColor} 0%, ${p.accentColor}99 100%)` }}
                    >
                      <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                        <Code2 className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Info */}
                    <div className="p-6">
                      <p className="text-xs text-charcoal-700/60 tracking-wider mb-2">{p.type}</p>
                      <h3 className="text-xl font-semibold text-charcoal-900 group-hover:text-accent-orange transition-colors mb-2">
                        {p.title}
                      </h3>
                      <p className="text-sm text-charcoal-700 line-clamp-2">{p.excerpt}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}

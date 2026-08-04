'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ExternalLink, Github, ArrowRight, User } from 'lucide-react'
import { projects, type ProjectCategory } from '@/lib/data'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const filterTags: { value: ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'ml', label: 'ML / CV' },
  { value: 'nlp', label: 'NLP' },
  { value: 'web', label: 'Web' },
]

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = activeFilter === 'all' || project.category === activeFilter
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  return (
    <section id="projects" className="py-24 section-padding bg-cream-50">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="label-text mb-4"
        >
          MY WORK
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl mb-6"
        >
          <span className="font-serif font-bold text-charcoal-900">Projects</span>{' '}
          <span className="font-serif italic text-accent-orange">& Builds.</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg text-charcoal-700 leading-relaxed"
        >
          From full-stack web applications to machine learning experiments. 
          Each project represents a learning journey and a real-world solution.
        </motion.p>
      </div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-12 space-y-6"
      >
        {/* Search Bar */}
        <div className="flex gap-3 max-w-xl">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-700/50" />
            <input
              type="text"
              placeholder="Search projects or technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-cream-100 border border-cream-300 rounded-sm text-sm focus:outline-none focus:border-accent-orange transition-colors"
            />
          </div>
          <Button variant="primary">SEARCH</Button>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag.value}
              onClick={() => setActiveFilter(tag.value)}
              className={`px-4 py-2 text-xs font-medium tracking-wider rounded-sm transition-all duration-300 ${
                activeFilter === tag.value
                  ? 'bg-charcoal-900 text-cream-50'
                  : 'bg-cream-100 text-charcoal-700 hover:bg-cream-200 border border-cream-300'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group card-base overflow-hidden hover-lift"
            >
              {/* Project Image/Poster */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div 
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ 
                    background: `linear-gradient(135deg, ${project.accentColor} 0%, ${project.accentColor}99 100%)` 
                  }}
                >
                  {/* Abstract Art */}
                  <div className="relative w-20 h-20">
                    <div 
                      className="absolute inset-0 rounded-full border-4 border-white/30 animate-pulse"
                    />
                    <div 
                      className="absolute inset-4 bg-white/20 rounded-full"
                    />
                  </div>
                  
                  {/* Year Badge */}
                  <span className="absolute bottom-4 right-4 text-white/70 text-xs font-medium tracking-wider">
                    {project.year}
                  </span>

                  {/* Role Badge */}
                  {project.role && (
                    <span className="absolute top-4 left-4 flex items-center gap-1 px-2 py-1 bg-white/20 text-white text-xs font-medium rounded">
                      <User size={12} /> {project.role}
                    </span>
                  )}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-charcoal-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Link
                    href={`/projects/${project.id}`}
                    className="px-4 py-2 bg-cream-50 text-charcoal-900 text-sm font-medium flex items-center gap-2 hover:bg-accent-orange hover:text-white transition-colors"
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-cream-50 text-charcoal-900 hover:bg-accent-orange hover:text-white transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-cream-50 text-charcoal-900 hover:bg-accent-orange hover:text-white transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-charcoal-700/60 mb-3">
                  <span className="tracking-wider">{project.date}</span>
                  <span>·</span>
                  <span className="tracking-wider">{project.type}</span>
                </div>

                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-orange transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-charcoal-700 leading-relaxed mb-4">
                  {project.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-cream-200 text-xs font-medium text-charcoal-700 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-1 text-xs font-medium text-charcoal-700/60">
                      +{project.tags.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Pagination Info */}
      <div className="mt-12 flex items-center justify-center">
        <span className="text-sm text-charcoal-700/60 tracking-wider">
          {filteredProjects.length} PROJECT{filteredProjects.length !== 1 ? 'S' : ''} SHOWN
        </span>
      </div>
    </section>
  )
}

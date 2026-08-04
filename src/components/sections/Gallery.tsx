'use client'

import { motion } from 'framer-motion'
import { galleryItems } from '@/lib/data'

export function Gallery() {
  return (
    <section id="gallery" className="py-24 section-padding bg-cream-50">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="label-text mb-4"
        >
          THE GALLERY
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-heading-xl md:text-display"
        >
          <span className="title-serif">Visual</span>{' '}
          <span className="title-italic">& Explorations.</span>
        </motion.h2>
      </div>

      {/* Gallery Grid - Masonry-like layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`relative overflow-hidden rounded-sm cursor-pointer group ${
              item.size === 'large' ? 'col-span-2 row-span-2' : ''
            }`}
          >
            <div 
              className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-110`}
            />
            
            {/* Overlay content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="text-xs font-medium tracking-[0.2em] opacity-80"
                >
                  {item.label}
                </motion.span>
              </div>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-charcoal-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-cream-50 text-sm font-medium tracking-wider">VIEW</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

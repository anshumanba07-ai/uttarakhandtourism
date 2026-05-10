'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Video } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import ImageLightbox from '@/components/ui/ImageLightbox'
import { galleryImages } from '@/lib/data'

export default function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  // Create masonry layout with different heights
  const getSpanClass = (index: number) => {
    const patterns = [
      'md:col-span-2 md:row-span-2',
      '',
      '',
      'md:col-span-2',
      '',
      'md:row-span-2',
      '',
      '',
      'md:col-span-2',
      '',
      '',
      'md:col-span-2 md:row-span-2',
    ]
    return patterns[index % patterns.length]
  }

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Visual Journey"
          subtitle="Immerse yourself in the breathtaking beauty of Uttarakhand through our curated collection of photographs."
        />

        {/* Gallery Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {[
            { icon: Camera, label: 'Photographs', value: '500+' },
            { icon: Video, label: 'Drone Shots', value: '120+' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3 glass rounded-xl px-6 py-3"
            >
              <stat.icon className="w-5 h-5 text-sunset-orange" />
              <div>
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${getSpanClass(idx)}`}
              onClick={() => openLightbox(idx)}
            >
              <img
                src={image}
                alt={`Uttarakhand gallery ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={galleryImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  )
}

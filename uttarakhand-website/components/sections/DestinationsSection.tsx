'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Thermometer, Calendar, ChevronRight, X } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { destinations } from '@/lib/data'

export default function DestinationsSection() {
  const [selectedDestination, setSelectedDestination] = useState<
    (typeof destinations)[0] | null
  >(null)
  const [filter, setFilter] = useState('All')

  const categories = [
    'All',
    ...Array.from(new Set(destinations.map((d) => d.category))),
  ]

  const filteredDestinations =
    filter === 'All'
      ? destinations
      : destinations.filter((d) => d.category === filter)

  return (
    <section id="destinations" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Popular Destinations"
          subtitle="From serene hill stations to sacred temples, explore the most captivating places in Uttarakhand"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === category
                  ? 'bg-sunset-orange text-white shadow-lg shadow-sunset-orange/30'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Destinations Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((destination, idx) => (
              <motion.div
                key={destination.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedDestination(destination)}
              >
                <div className="glass rounded-2xl overflow-hidden card-hover">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover img-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-medium bg-sunset-orange/90 text-white rounded-full">
                        {destination.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-display font-bold text-white mb-1">
                        {destination.name}
                      </h3>
                      <p className="text-sm text-gray-300 line-clamp-1">
                        {destination.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                      <div className="flex items-center gap-1">
                        <Thermometer className="w-4 h-4" />
                        <span>{destination.weather.temp}°C</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{destination.elevation}</span>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                      {destination.description}
                    </p>
                    <div className="flex items-center text-sunset-orange text-sm font-medium group-hover:gap-2 transition-all">
                      <span>Explore More</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Destination Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 lightbox-overlay"
            onClick={() => setSelectedDestination(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-dark rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mountain-dark via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="px-3 py-1 text-xs font-medium bg-sunset-orange text-white rounded-full mb-2 inline-block">
                    {selectedDestination.category}
                  </span>
                  <h2 className="text-3xl font-display font-bold text-white">
                    {selectedDestination.name}
                  </h2>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <p className="text-gray-300 leading-relaxed">
                  {selectedDestination.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Thermometer className="w-4 h-4" />
                      <span className="text-sm">Weather</span>
                    </div>
                    <p className="text-white font-medium">
                      {selectedDestination.weather.temp}°C -{' '}
                      {selectedDestination.weather.condition}
                    </p>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Elevation</span>
                    </div>
                    <p className="text-white font-medium">
                      {selectedDestination.elevation}
                    </p>
                  </div>
                  <div className="glass rounded-xl p-4 col-span-2">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Best Time to Visit</span>
                    </div>
                    <p className="text-white font-medium">
                      {selectedDestination.bestTime}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Nearby Attractions
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDestination.nearby.map((place) => (
                      <span
                        key={place}
                        className="px-3 py-1 text-sm glass rounded-full text-gray-300"
                      >
                        {place}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

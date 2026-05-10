'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ChefHat, X, Utensils } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { foodItems } from '@/lib/data'

export default function FoodSection() {
  const [selectedFood, setSelectedFood] = useState<(typeof foodItems)[0] | null>(null)

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-sunset-orange/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Culinary Heritage"
          subtitle="Savor the authentic flavors of Uttarakhand - simple, nutritious, and deeply rooted in the mountain lifestyle."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {foodItems.map((food, idx) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedFood(food)}
            >
              <div className="glass rounded-2xl overflow-hidden card-hover">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 text-xs font-medium bg-sunset-orange/90 text-white rounded-full">
                      {food.type}
                    </span>
                    <span className="px-3 py-1 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full">
                      {food.region}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-display font-bold text-white">
                      {food.name}
                    </h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                    {food.description}
                  </p>
                  <div className="flex items-center gap-2 text-sunset-orange text-sm font-medium">
                    <Utensils className="w-4 h-4" />
                    <span>View Recipe</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Food Modal */}
      <AnimatePresence>
        {selectedFood && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 lightbox-overlay"
            onClick={() => setSelectedFood(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-dark rounded-3xl max-w-lg w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={selectedFood.image}
                  alt={selectedFood.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mountain-dark via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedFood(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <h2 className="text-3xl font-display font-bold text-white">
                    {selectedFood.name}
                  </h2>
                  <div className="flex gap-2 mt-2">
                    <span className="px-3 py-1 text-xs bg-sunset-orange text-white rounded-full">
                      {selectedFood.type}
                    </span>
                    <span className="px-3 py-1 text-xs bg-white/20 text-white rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {selectedFood.region}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-gray-300">{selectedFood.description}</p>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-sunset-orange" />
                    Key Ingredients
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedFood.ingredients.map((ingredient) => (
                      <span
                        key={ingredient}
                        className="px-3 py-1 text-sm glass rounded-full text-gray-300"
                      >
                        {ingredient}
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

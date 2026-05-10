'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Mountain, Clock, Route } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { adventureActivities } from '@/lib/data'

export default function AdventureSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section id="adventure" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-forest-green/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Adventure & Activities"
          subtitle="From the highest peaks to the wildest rivers, Uttarakhand offers adrenaline-pumping experiences for every adventure enthusiast."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {adventureActivities.map((activity, idx) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === activity.id ? null : activity.id)
                }
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{activity.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {activity.name}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Difficulty: {activity.difficulty}
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedId === activity.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedId === activity.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 space-y-4">
                      <p className="text-gray-300">{activity.description}</p>

                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Clock className="w-4 h-4 text-sunset-orange" />
                        <span>Best Season: {activity.bestSeason}</span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                          <Route className="w-4 h-4 text-sunset-orange" />
                          <span>Top Routes:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activity.topRoutes.map((route) => (
                            <span
                              key={route}
                              className="px-3 py-1 text-sm glass rounded-full text-gray-300"
                            >
                              {route}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

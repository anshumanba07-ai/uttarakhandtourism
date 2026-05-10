'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar,
  Mountain,
  Footprints,
  MapPin,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  Thermometer,
} from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { charDhamData } from '@/lib/data'

const preparationChecklist = [
  'Register online at official portal',
  'Get medical fitness certificate (60+ years)',
  'Carry warm clothing and rain gear',
  'Pack essential medicines and first-aid kit',
  'Book accommodation in advance',
  'Carry valid ID proof and Yatra Pass',
  'Acclimatize for high altitude',
  'Carry sufficient cash (limited ATMs)',
]

const safetyTips = [
  'Avoid monsoon season (July-August) due to landslides',
  'Start early morning drives to avoid traffic',
  'Stay hydrated and avoid overexertion',
  'Follow instructions at checkpoints',
  'Keep emergency contact numbers handy',
  'Respect local customs and traditions',
]

export default function CharDhamSection() {
  const [activeTab, setActiveTab] = useState<'info' | 'checklist' | 'safety'>('info')

  return (
    <section id="char-dham" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sunset-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-spiritual-saffron/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Char Dham Yatra"
          subtitle="Embark on the most sacred pilgrimage in Hinduism. Visit the four holy abodes nestled in the Himalayas."
        />

        {/* Temple Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {charDhamData.temples.map((temple, idx) => (
            <motion.div
              key={temple.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl overflow-hidden card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={temple.image}
                  alt={temple.name}
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-display font-bold text-white">
                    {temple.name}
                  </h3>
                  <p className="text-sm text-sunset-gold">{temple.deity}</p>
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-4 h-4 text-sunset-orange" />
                  <span>Opens: {temple.openingDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-4 h-4 text-sunset-orange" />
                  <span>Closes: {temple.closingDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Mountain className="w-4 h-4 text-sunset-orange" />
                  <span>{temple.elevation}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Footprints className="w-4 h-4 text-sunset-orange" />
                  <span>{temple.trekDistance}</span>
                </div>
                <p className="text-sm text-gray-400 mt-3">
                  {temple.description}
                </p>
                <div className="pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>Winter Home: {temple.winterHome}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          {/* Tab Buttons */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { id: 'info', label: 'Yatra Information', icon: Calendar },
              { id: 'checklist', label: 'Preparation Checklist', icon: CheckCircle },
              { id: 'safety', label: 'Safety Tips', icon: AlertTriangle },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-sunset-orange text-white shadow-lg shadow-sunset-orange/30'
                    : 'glass text-gray-400 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'info' && (
              <motion.div
                key="info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Registration Process
                    </h3>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-sunset-orange/20 text-sunset-orange flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          1
                        </span>
                        <span>
                          Visit{' '}
                          <a
                            href={charDhamData.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sunset-gold hover:underline inline-flex items-center gap-1"
                          >
                            official portal
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-sunset-orange/20 text-sunset-orange flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          2
                        </span>
                        <span>
                          Fill registration form with personal and travel details
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-sunset-orange/20 text-sunset-orange flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          3
                        </span>
                        <span>
                          Download and print your Yatra Pass
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-sunset-orange/20 text-sunset-orange flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          4
                        </span>
                        <span>
                          Carry printed pass at all checkpoints
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="glass rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Helicopter Services
                    </h3>
                    <p className="text-gray-300 mb-4">
                      Book helicopter services for Kedarnath and other dhams
                      through IRCTC for a comfortable pilgrimage experience.
                    </p>
                    <a
                      href={charDhamData.helicopterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-sunset-orange/20 text-sunset-orange rounded-lg hover:bg-sunset-orange/30 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Book Helicopter
                    </a>
                    <div className="mt-4 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-yellow-200">
                          Medical fitness certificate mandatory for pilgrims
                          above 60 years of age.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Route Map */}
                <div className="glass rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Recommended Route
                  </h3>
                  <div className="flex flex-wrap items-center gap-4">
                    {['Haridwar/Rishikesh', 'Yamunotri', 'Gangotri', 'Kedarnath', 'Badrinath'].map(
                      (place, idx) => (
                        <div key={place} className="flex items-center gap-4">
                          <div className="px-4 py-2 glass rounded-lg text-white text-sm font-medium">
                            {place}
                          </div>
                          {idx < 4 && (
                            <div className="w-8 h-0.5 bg-gradient-to-r from-sunset-orange to-sunset-gold" />
                          )}
                        </div>
                      )
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mt-4">
                    Total duration: 10-14 days by road | 5-7 days by helicopter
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'checklist' && (
              <motion.div
                key="checklist"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="grid md:grid-cols-2 gap-4">
                  {preparationChecklist.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-3 p-4 glass rounded-xl"
                    >
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'safety' && (
              <motion.div
                key="safety"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="grid md:grid-cols-2 gap-4">
                  {safetyTips.map((tip, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-3 p-4 glass rounded-xl"
                    >
                      <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{tip}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

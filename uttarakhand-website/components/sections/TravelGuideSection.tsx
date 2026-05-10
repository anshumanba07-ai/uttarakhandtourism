'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calculator,
  Map,
  Backpack,
  Sun,
  Bus,
  Hotel,
  Route,
  ChevronRight,
  Check,
} from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'

const budgetRanges = [
  { label: 'Budget', min: 15000, max: 25000, perDay: '₹1,500-2,500', desc: 'Hostels, local transport, basic meals' },
  { label: 'Mid-Range', min: 35000, max: 60000, perDay: '₹3,500-6,000', desc: '3-star hotels, private cabs, restaurants' },
  { label: 'Luxury', min: 80000, max: 150000, perDay: '₹8,000-15,000', desc: 'Resorts, helicopter, fine dining' },
]

const itineraries = [
  {
    title: 'Spiritual Sojourn (7 Days)',
    days: ['Haridwar', 'Rishikesh', 'Yamunotri', 'Gangotri', 'Kedarnath', 'Badrinath', 'Rishikesh'],
    highlights: ['Ganga Aarti', 'Yoga Retreat', 'Char Dham'],
  },
  {
    title: 'Hill Station Hop (5 Days)',
    days: ['Dehradun', 'Mussoorie', 'Dhanaulti', 'Chopta', 'Nainital'],
    highlights: ['Kempty Falls', 'Tungnath Trek', 'Naini Lake'],
  },
  {
    title: 'Adventure Expedition (6 Days)',
    days: ['Rishikesh', 'Shivpuri', 'Auli', 'Valley of Flowers', 'Hemkund Sahib', 'Rishikesh'],
    highlights: ['River Rafting', 'Skiing', 'Trekking'],
  },
]

const packingList = {
  essential: ['Warm jackets & thermals', 'Raincoat/poncho', 'Trekking shoes', 'Sunscreen & sunglasses', 'First-aid kit', 'Power bank'],
  documents: ['ID proof', 'Hotel bookings', 'Travel insurance', 'Emergency contacts'],
  optional: ['Camera & tripod', 'Binoculars', 'Trekking pole', 'Water bottle'],
}

const transportOptions = [
  { mode: 'By Air', desc: 'Jolly Grant Airport (Dehradun) - nearest airport', icon: '✈️' },
  { mode: 'By Train', desc: 'Haridwar, Dehradun, Kathgodam - major stations', icon: '🚂' },
  { mode: 'By Road', desc: 'Well-connected via NH 7, NH 109, NH 309', icon: '🚌' },
  { mode: 'Local Transport', desc: 'Taxis, buses, shared jeeps available', icon: '🚗' },
]

export default function TravelGuideSection() {
  const [budgetDays, setBudgetDays] = useState(5)
  const [activeTab, setActiveTab] = useState<'budget' | 'itinerary' | 'packing' | 'transport'>('budget')

  const selectedBudget = budgetRanges.find(
    (b) => budgetDays <= 5 ? b.label === 'Budget' : budgetDays <= 10 ? b.label === 'Mid-Range' : b.label === 'Luxury'
  ) || budgetRanges[1]

  return (
    <section id="travel-guide" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Travel Planner"
          subtitle="Everything you need to plan your perfect Uttarakhand journey - from budget estimates to packing lists."
        />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'budget', label: 'Budget Calculator', icon: Calculator },
            { id: 'itinerary', label: 'Itineraries', icon: Map },
            { id: 'packing', label: 'Packing List', icon: Backpack },
            { id: 'transport', label: 'Transport', icon: Bus },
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

        {/* Budget Calculator */}
        {activeTab === 'budget' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-8"
          >
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-display font-bold text-white mb-6 text-center">
                Trip Budget Estimator
              </h3>

              <div className="mb-8">
                <label className="text-gray-300 mb-2 block">Trip Duration: {budgetDays} days</label>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={budgetDays}
                  onChange={(e) => setBudgetDays(parseInt(e.target.value))}
                  className="w-full h-2 bg-mountain-light rounded-lg appearance-none cursor-pointer accent-sunset-orange"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>3 days</span>
                  <span>15 days</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {budgetRanges.map((range) => (
                  <div
                    key={range.label}
                    className={`p-4 rounded-xl border transition-all ${
                      selectedBudget.label === range.label
                        ? 'border-sunset-orange bg-sunset-orange/10'
                        : 'border-white/10 glass'
                    }`}
                  >
                    <h4 className="text-lg font-semibold text-white mb-1">{range.label}</h4>
                    <p className="text-2xl font-bold text-sunset-gold mb-1">{range.perDay}</p>
                    <p className="text-xs text-gray-400">{range.desc}</p>
                  </div>
                ))}
              </div>

              <div className="glass rounded-xl p-6 text-center">
                <p className="text-gray-400 mb-2">Estimated Total for {budgetDays} Days</p>
                <p className="text-4xl font-display font-bold text-gradient">
                  ₹{(selectedBudget.min * (budgetDays / 7)).toLocaleString()} - ₹{(selectedBudget.max * (budgetDays / 7)).toLocaleString()}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Itineraries */}
        {activeTab === 'itinerary' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {itineraries.map((itinerary, idx) => (
              <motion.div
                key={itinerary.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <h3 className="text-xl font-semibold text-white mb-4">{itinerary.title}</h3>
                <div className="space-y-3 mb-6">
                  {itinerary.days.map((day, dayIdx) => (
                    <div key={dayIdx} className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-sunset-orange/20 text-sunset-orange flex items-center justify-center text-sm font-bold">
                        {dayIdx + 1}
                      </span>
                      <span className="text-gray-300">{day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {itinerary.highlights.map((highlight) => (
                    <span key={highlight} className="px-3 py-1 text-xs glass rounded-full text-gray-300">
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Packing List */}
        {activeTab === 'packing' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {Object.entries(packingList).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4 capitalize flex items-center gap-2">
                  <Backpack className="w-5 h-5 text-sunset-orange" />
                  {category}
                </h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Transport */}
        {activeTab === 'transport' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {transportOptions.map((option, idx) => (
              <motion.div
                key={option.mode}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 flex items-start gap-4 card-hover"
              >
                <span className="text-4xl">{option.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{option.mode}</h3>
                  <p className="text-gray-400">{option.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}

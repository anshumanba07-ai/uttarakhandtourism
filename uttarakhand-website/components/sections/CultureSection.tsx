'use client'

import { motion } from 'framer-motion'
import { Music, Shirt, Utensils, PartyPopper, Languages, Home } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { cultureData } from '@/lib/data'

const cultureCategories = [
  {
    icon: PartyPopper,
    title: 'Folk Dances',
    items: cultureData.dances,
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
  },
  {
    icon: PartyPopper,
    title: 'Festivals',
    items: cultureData.festivals,
    color: 'from-orange-500/20 to-red-500/20',
    iconColor: 'text-orange-400',
  },
  {
    icon: Shirt,
    title: 'Traditional Clothing',
    items: [
      { name: 'Ghagra-Pichora', description: 'Traditional Kumaoni attire for women with distinctive jewelry.' },
      { name: 'Dhoti-Kurta', description: 'Traditional Garhwali men's wear, often with a woolen cap.' },
      { name: 'Thalka', description: 'A woolen shawl worn by men in the higher regions.' },
      { name: 'Nathuli', description: 'A distinctive nose ring worn by married women.' },
    ],
    color: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: Languages,
    title: 'Languages',
    items: cultureData.languages.map((lang) => ({ name: lang, description: `Spoken in ${lang === 'Garhwali' ? 'Garhwal region' : lang === 'Kumaoni' ? 'Kumaon region' : 'various areas'}.` })),
    color: 'from-green-500/20 to-emerald-500/20',
    iconColor: 'text-green-400',
  },
  {
    icon: Music,
    title: 'Music & Instruments',
    items: cultureData.instruments.map((inst) => ({ name: inst, description: `Traditional instrument used in folk music and celebrations.` })),
    color: 'from-yellow-500/20 to-amber-500/20',
    iconColor: 'text-yellow-400',
  },
  {
    icon: Home,
    title: 'Village Life',
    items: [
      { name: 'Pahadi Architecture', description: 'Traditional stone and wood houses built to withstand harsh winters.' },
      { name: 'Organic Farming', description: 'Terraced farming on mountain slopes using traditional methods.' },
      { name: 'Community Living', description: 'Strong community bonds with shared responsibilities.' },
      { name: 'Handicrafts', description: 'Wool weaving, wood carving, and traditional art forms.' },
    ],
    color: 'from-rose-500/20 to-pink-500/20',
    iconColor: 'text-rose-400',
  },
]

export default function CultureSection() {
  return (
    <section id="culture" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-mountain-dark via-mountain-mid to-mountain-dark" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Culture & Traditions"
          subtitle="Experience the rich cultural heritage of Uttarakhand - vibrant folk dances, colorful festivals, traditional cuisine, and warm hospitality."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cultureCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl overflow-hidden card-hover"
            >
              <div className={`p-6 bg-gradient-to-br ${category.color}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-white/10">
                    <category.icon className={`w-6 h-6 ${category.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {category.items.map((item, itemIdx) => (
                    <motion.div
                      key={itemIdx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 + itemIdx * 0.05 }}
                      className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <h4 className="text-sm font-medium text-white mb-1">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-400">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

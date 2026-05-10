'use client'

import { motion } from 'framer-motion'
import { MapPin, Mountain, Waves, TreePine, Church, Users } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { stats } from '@/lib/data'

const quickFacts = [
  {
    icon: MapPin,
    label: 'Capital',
    value: 'Dehradun (Winter), Gairsain (Summer)',
  },
  {
    icon: Mountain,
    label: 'Highest Peak',
    value: 'Nanda Devi (7,816 m)',
  },
  {
    icon: Waves,
    label: 'Major Rivers',
    value: 'Ganga, Yamuna, Alaknanda, Bhagirathi',
  },
  {
    icon: TreePine,
    label: 'National Parks',
    value: 'Jim Corbett, Nanda Devi, Valley of Flowers',
  },
  {
    icon: Church,
    label: 'Famous Temples',
    value: 'Kedarnath, Badrinath, Yamunotri, Gangotri',
  },
  {
    icon: Users,
    label: 'Population',
    value: '~11 Million',
  },
]

export default function OverviewSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="The Land of Gods"
          subtitle="Uttarakhand, also known as Devbhoomi, is a state in northern India crossed by the Himalayas. It's known for its Hindu pilgrimage sites, national parks, and stunning natural beauty."
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="glass rounded-2xl p-6 h-full">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Facts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickFacts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-xl p-5 flex items-start gap-4 hover:bg-white/10 transition-colors"
            >
              <div className="p-3 rounded-lg bg-sunset-orange/20">
                <fact.icon className="w-5 h-5 text-sunset-orange" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-1">
                  {fact.label}
                </h3>
                <p className="text-white font-medium">{fact.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 glass rounded-3xl p-8 text-center"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-4">
            Explore Uttarakhand Map
          </h3>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Discover all 13 districts, major rivers, national parks, and
            pilgrimage sites across the state.
          </p>
          <div className="relative rounded-2xl overflow-hidden bg-mountain-mid h-80 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-sunset-orange mx-auto mb-4" />
              <p className="text-gray-400">
                Interactive map loading...
                <br />
                <span className="text-sm">
                  (Connect to mapping API for full functionality)
                </span>
              </p>
            </div>
            {/* Decorative map elements */}
            <div className="absolute top-4 left-4 glass rounded-lg p-3">
              <div className="text-xs text-gray-400">Garhwal Region</div>
              <div className="text-sm text-white font-medium">
                7 Districts
              </div>
            </div>
            <div className="absolute bottom-4 right-4 glass rounded-lg p-3">
              <div className="text-xs text-gray-400">Kumaon Region</div>
              <div className="text-sm text-white font-medium">
                6 Districts
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

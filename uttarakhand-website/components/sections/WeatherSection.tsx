'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Cloud, CloudRain, Snowflake, Wind, Droplets, Thermometer, Calendar } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'

const seasons = [
  {
    name: 'Summer',
    months: 'March - June',
    temp: '15°C - 35°C',
    icon: Sun,
    color: 'from-yellow-500/20 to-orange-500/20',
    description: 'Best time for hill stations, Char Dham Yatra, and sightseeing. Pleasant weather in the mountains.',
    activities: ['Char Dham Yatra', 'Hill Station Visits', 'Trekking', 'Camping'],
  },
  {
    name: 'Monsoon',
    months: 'July - September',
    temp: '20°C - 30°C',
    icon: CloudRain,
    color: 'from-blue-500/20 to-cyan-500/20',
    description: 'Valley of Flowers is in full bloom. Lush greenery but landslide risks on mountain roads.',
    activities: ['Valley of Flowers', 'Waterfall Visits', 'Photography', 'Ayurveda'],
  },
  {
    name: 'Autumn',
    months: 'October - November',
    temp: '10°C - 25°C',
    icon: Wind,
    color: 'from-orange-500/20 to-red-500/20',
    description: 'Clear skies, perfect visibility, and ideal for all activities. Post-monsoon freshness.',
    activities: ['Trekking', 'Wildlife Safari', 'Sightseeing', 'Photography'],
  },
  {
    name: 'Winter',
    months: 'December - February',
    temp: '-5°C - 15°C',
    icon: Snowflake,
    color: 'from-blue-500/20 to-white/20',
    description: 'Snow-covered peaks, skiing in Auli, and serene landscapes. Char Dham temples are closed.',
    activities: ['Skiing in Auli', 'Snow Trekking', 'Hot Springs', 'Winter Sports'],
  },
]

const currentWeather = {
  location: 'Dehradun',
  temp: 22,
  condition: 'Partly Cloudy',
  humidity: 65,
  windSpeed: 12,
  feelsLike: 24,
  forecast: [
    { day: 'Mon', temp: 23, condition: 'Sunny' },
    { day: 'Tue', temp: 24, condition: 'Cloudy' },
    { day: 'Wed', temp: 22, condition: 'Rain' },
    { day: 'Thu', temp: 21, condition: 'Cloudy' },
    { day: 'Fri', temp: 23, condition: 'Sunny' },
  ],
}

export default function WeatherSection() {
  const [selectedSeason, setSelectedSeason] = useState(0)

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="w-6 h-6 text-yellow-400" />
      case 'cloudy': return <Cloud className="w-6 h-6 text-gray-400" />
      case 'rain': return <CloudRain className="w-6 h-6 text-blue-400" />
      default: return <Sun className="w-6 h-6 text-yellow-400" />
    }
  }

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Weather & Seasons"
          subtitle="Plan your visit according to the season. Each season in Uttarakhand offers a unique experience."
        />

        {/* Current Weather Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-center gap-6">
              <div className="text-6xl">
                {currentWeather.condition === 'Partly Cloudy' ? (
                  <Cloud className="w-20 h-20 text-gray-300" />
                ) : (
                  <Sun className="w-20 h-20 text-yellow-400" />
                )}
              </div>
              <div>
                <h3 className="text-3xl font-display font-bold text-white">
                  {currentWeather.temp}°C
                </h3>
                <p className="text-gray-400">{currentWeather.condition}</p>
                <p className="text-sm text-gray-500">{currentWeather.location}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <Droplets className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                <p className="text-lg font-semibold text-white">{currentWeather.humidity}%</p>
                <p className="text-xs text-gray-400">Humidity</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <Wind className="w-5 h-5 text-gray-400 mx-auto mb-2" />
                <p className="text-lg font-semibold text-white">{currentWeather.windSpeed} km/h</p>
                <p className="text-xs text-gray-400">Wind</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <Thermometer className="w-5 h-5 text-sunset-orange mx-auto mb-2" />
                <p className="text-lg font-semibold text-white">{currentWeather.feelsLike}°C</p>
                <p className="text-xs text-gray-400">Feels Like</p>
              </div>
            </div>
          </div>

          {/* 5-Day Forecast */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <h4 className="text-sm font-medium text-gray-400 mb-4">5-Day Forecast</h4>
            <div className="flex justify-between">
              {currentWeather.forecast.map((day) => (
                <div key={day.day} className="text-center">
                  <p className="text-sm text-gray-400 mb-2">{day.day}</p>
                  {getWeatherIcon(day.condition)}
                  <p className="text-lg font-semibold text-white mt-2">{day.temp}°</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Seasonal Timeline */}
        <div className="grid md:grid-cols-4 gap-4">
          {seasons.map((season, idx) => (
            <motion.div
              key={season.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass rounded-2xl p-6 cursor-pointer transition-all ${
                selectedSeason === idx ? 'ring-2 ring-sunset-orange' : ''
              }`}
              onClick={() => setSelectedSeason(idx)}
            >
              <div className={`p-4 rounded-xl bg-gradient-to-br ${season.color} mb-4`}>
                <season.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-1">{season.name}</h3>
              <div className="flex items-center gap-1 text-sm text-gray-400 mb-3">
                <Calendar className="w-3 h-3" />
                <span>{season.months}</span>
              </div>
              <p className="text-sm text-sunset-gold font-medium mb-3">{season.temp}</p>
              <p className="text-sm text-gray-400">{season.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Selected Season Activities */}
        <motion.div
          key={selectedSeason}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Best Activities in {seasons[selectedSeason].name}
          </h3>
          <div className="flex flex-wrap gap-3">
            {seasons[selectedSeason].activities.map((activity) => (
              <span
                key={activity}
                className="px-4 py-2 glass rounded-full text-gray-300 flex items-center gap-2"
              >
                <Sun className="w-4 h-4 text-sunset-orange" />
                {activity}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

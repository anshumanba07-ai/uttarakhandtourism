'use client'

import { useEffect } from 'react'
import Navigation from '@/components/sections/Navigation'
import HeroSection from '@/components/sections/HeroSection'
import OverviewSection from '@/components/sections/OverviewSection'
import DestinationsSection from '@/components/sections/DestinationsSection'
import CharDhamSection from '@/components/sections/CharDhamSection'
import AdventureSection from '@/components/sections/AdventureSection'
import CultureSection from '@/components/sections/CultureSection'
import FoodSection from '@/components/sections/FoodSection'
import GallerySection from '@/components/sections/GallerySection'
import WeatherSection from '@/components/sections/WeatherSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import TravelGuideSection from '@/components/sections/TravelGuideSection'
import BlogSection from '@/components/sections/BlogSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/sections/Footer'
import ParticleBackground from '@/components/ui/ParticleBackground'

export default function Home() {
  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    document.documentElement.style.scrollBehavior = 'smooth'

    // Add cursor glow effect
    const cursorGlow = document.createElement('div')
    cursorGlow.className = 'cursor-glow hidden md:block'
    document.body.appendChild(cursorGlow)

    const moveCursor = (e: MouseEvent) => {
      cursorGlow.style.left = e.clientX + 'px'
      cursorGlow.style.top = e.clientY + 'px'
      cursorGlow.style.opacity = '1'
    }

    const hideCursor = () => {
      cursorGlow.style.opacity = '0'
    }

    document.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseleave', hideCursor)

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', hideCursor)
      cursorGlow.remove()
    }
  }, [])

  return (
    <main className="relative min-h-screen bg-mountain-dark">
      <ParticleBackground />
      <Navigation />
      <HeroSection />
      <OverviewSection />
      <DestinationsSection />
      <CharDhamSection />
      <AdventureSection />
      <CultureSection />
      <FoodSection />
      <GallerySection />
      <WeatherSection />
      <TestimonialsSection />
      <TravelGuideSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

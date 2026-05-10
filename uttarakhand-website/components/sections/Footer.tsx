'use client'

import { motion } from 'framer-motion'
import { Mountain, Facebook, Twitter, Instagram, Youtube, Mail, ArrowRight, Heart, Code2 } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Destinations', href: '#destinations' },
  { name: 'Char Dham', href: '#char-dham' },
  { name: 'Adventure', href: '#adventure' },
  { name: 'Culture', href: '#culture' },
  { name: 'Gallery', href: '#gallery' },
]

const resources = [
  { name: 'Travel Guide', href: '#travel-guide' },
  { name: 'Weather', href: '#weather' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative overflow-hidden">
      {/* Mountain Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-bottom bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mountain-dark via-mountain-dark/95 to-mountain-dark/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 md:p-12 mb-16 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Stay Updated with Uttarakhand
          </h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter for travel updates, festival alerts, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-sunset-orange transition-colors"
              />
            </div>
            <button className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap">
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="w-8 h-8 text-sunset-orange" />
              <span className="text-xl font-display font-bold text-white">Uttarakhand</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Discover the mystical land of Devbhoomi. Where the Himalayas meet the sky and spirituality flows like sacred rivers.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-gray-400 hover:text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Directorate of Tourism</li>
              <li>4-A, Rajpur Road</li>
              <li>Dehradun, Uttarakhand</li>
              <li>Pin: 248001</li>
              <li className="pt-2">
                <a href="tel:+911352623233" className="hover:text-white transition-colors">
                  +91-135-2623233
                </a>
              </li>
              <li>
                <a href="mailto:tourism@uttarakhand.gov.in" className="hover:text-white transition-colors">
                  tourism@uttarakhand.gov.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Creator Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 mb-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sunset-orange/10 via-transparent to-sunset-gold/10" />
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Code2 className="w-5 h-5 text-sunset-orange" />
              <span className="text-sm text-gray-400 uppercase tracking-widest">Designed & Developed By</span>
              <Code2 className="w-5 h-5 text-sunset-orange" />
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gradient-sunset mb-2">
              ANSHUMAN BAGWADI
            </h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              Crafted with passion for the divine land of Uttarakhand. Every pixel dedicated to showcasing the beauty of Devbhoomi.
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
              <span>Full Stack Developer</span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span>UI/UX Designer</span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span>Creative Technologist</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2026 Uttarakhand Tourism. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for Devbhoomi
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

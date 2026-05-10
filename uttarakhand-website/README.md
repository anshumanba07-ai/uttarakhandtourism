# Uttarakhand Tourism Website

A world-class, modern, fully responsive website about Uttarakhand that combines tourism, culture, adventure, spirituality, and modern design into one seamless experience.

## Features

### Design & UX
- Premium modern UI/UX with glassmorphism effects
- Smooth animations and transitions using Framer Motion
- Cinematic mountain-inspired visuals
- Dark + glassmorphism + nature-inspired color palette
- Fully responsive on mobile, tablet, and desktop
- Parallax scrolling effects
- Hover effects and micro-interactions
- Animated counters and scroll-triggered animations
- Cursor glow effect
- Floating particles background
- Custom scrollbar styling

### Sections
1. **Hero Section** - Fullscreen cinematic hero with animated background, live weather/time widget
2. **Navigation** - Sticky navbar with smooth scrolling, mobile hamburger menu
3. **Overview** - Interactive map, key facts, animated statistics counters
4. **Destinations** - Beautiful destination cards with filtering, modal details
5. **Char Dham Yatra** - Temple information, registration guide, preparation checklist, safety tips
6. **Adventure & Activities** - Expandable activity cards with hover effects
7. **Culture & Traditions** - Folk dances, festivals, clothing, languages, music, village life
8. **Food Section** - Famous Uttarakhand dishes with recipe details
9. **Gallery** - Masonry image gallery with lightbox preview
10. **Weather & Seasons** - Real-time weather UI, seasonal timeline
11. **Testimonials** - Traveler reviews with animated sliders
12. **Travel Planner** - Budget calculator, suggested itineraries, packing checklist, transport guide
13. **Blog** - Travel articles and guides
14. **Contact** - Contact form, emergency numbers
15. **Footer** - Quick links, social media, newsletter subscription

### Technical Features
- React + Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Responsive design (mobile-first)
- SEO optimized with metadata
- Lazy loading images
- Dark/Light mode toggle
- Accessibility optimized
- Clean scalable code architecture
- Reusable UI components

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks + Zustand (ready)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uttarakhand-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static export will be generated in the `dist` folder.

## Project Structure

```
uttarakhand-website/
├── app/
│   ├── globals.css          # Global styles, animations, utilities
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── sections/            # Page sections
│   │   ├── Navigation.tsx
│   │   ├── HeroSection.tsx
│   │   ├── OverviewSection.tsx
│   │   ├── DestinationsSection.tsx
│   │   ├── CharDhamSection.tsx
│   │   ├── AdventureSection.tsx
│   │   ├── CultureSection.tsx
│   │   ├── FoodSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── WeatherSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── TravelGuideSection.tsx
│   │   ├── BlogSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   └── ui/                  # Reusable UI components
│       ├── ParticleBackground.tsx
│       ├── AnimatedCounter.tsx
│       ├── GlassCard.tsx
│       ├── SectionTitle.tsx
│       └── ImageLightbox.tsx
├── hooks/                   # Custom React hooks
│   ├── useScrollAnimation.ts
│   └── useTheme.ts
├── lib/                     # Utilities and data
│   ├── utils.ts
│   └── data.ts
├── public/                  # Static assets
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Color Palette

- **Mountain Dark**: `#0a0e17` - Primary background
- **Mountain Mid**: `#1a2332` - Secondary background
- **Forest Green**: `#1a3a2f` - Nature accent
- **River Blue**: `#1e3a5f` - Water accent
- **Sunset Orange**: `#c75b39` - Primary accent
- **Sunset Gold**: `#d4a843` - Secondary accent
- **Spiritual Saffron**: `#ff9933` - Spiritual accent

## Customization

### Adding New Destinations
Edit `lib/data.ts` and add to the `destinations` array:

```typescript
{
  id: 'new-destination',
  name: 'Destination Name',
  tagline: 'Short tagline',
  description: 'Description...',
  image: 'image-url',
  weather: { temp: 20, condition: 'Clear' },
  bestTime: 'Best time to visit',
  elevation: 'Elevation',
  nearby: ['Place 1', 'Place 2'],
  category: 'Category',
}
```

### Adding Blog Posts
Edit `lib/data.ts` and add to the `blogPosts` array.

### Changing Theme Colors
Edit `tailwind.config.ts` to customize the color palette.

## Performance Optimizations

- Static site generation with Next.js export
- Optimized images with lazy loading
- Minimal JavaScript bundle
- CSS animations where possible
- Efficient component rendering

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for educational and promotional purposes for Uttarakhand Tourism.

## Credits

- Images: Unsplash
- Icons: Lucide React
- Fonts: Google Fonts (Playfair Display, Inter)

---

**Made with love for Devbhoomi Uttarakhand** 🏔️

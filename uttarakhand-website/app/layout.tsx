import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Uttarakhand - Discover Devbhoomi | Official Tourism Portal',
  description: 'Explore the mystical land of Uttarakhand - Devbhoomi. Discover pristine Himalayan destinations, sacred Char Dham pilgrimage, thrilling adventures, rich culture, and divine spirituality. Plan your journey to the Land of Gods.',
  keywords: 'Uttarakhand, Devbhoomi, Char Dham, Himalayas, Nainital, Mussoorie, Rishikesh, Kedarnath, Badrinath, Valley of Flowers, tourism, pilgrimage, adventure, trekking, rafting, skiing',
  authors: [{ name: 'Uttarakhand Tourism' }],
  creator: 'Uttarakhand Tourism Department',
  publisher: 'Uttarakhand Government',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://uttarakhand-tourism.com',
    siteName: 'Uttarakhand Tourism',
    title: 'Uttarakhand - Discover Devbhoomi',
    description: 'Explore the mystical land of Uttarakhand - Devbhoomi. Discover Himalayan destinations, Char Dham, adventures, and rich culture.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Uttarakhand Himalayas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uttarakhand - Discover Devbhoomi',
    description: 'Explore the mystical land of Uttarakhand - Devbhoomi',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80'],
    creator: '@uttarakhandtourism',
  },
  alternates: {
    canonical: 'https://uttarakhand-tourism.com',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.svg', type: 'image/svg+xml', sizes: '180x180' },
    ],
    shortcut: ['/favicon.svg'],
  },
  manifest: '/site.webmanifest',
  category: 'travel',
  classification: 'Tourism, Travel, Culture, Spirituality, Adventure',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0e17' },
    { media: '(prefers-color-scheme: light)', color: '#f0f4f8' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark light',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" dir="ltr">
      <head>
        <link rel="mask-icon" href="/favicon.svg" color="#c75b39" />
        <meta name="msapplication-TileColor" content="#0a0e17" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="alternate" hrefLang="en" href="https://uttarakhand-tourism.com" />
        <link rel="alternate" hrefLang="hi" href="https://uttarakhand-tourism.com/hi" />
        <link rel="alternate" hrefLang="x-default" href="https://uttarakhand-tourism.com" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

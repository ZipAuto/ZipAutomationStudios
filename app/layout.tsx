import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import BackgroundSvg from '@/components/background-svg'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: 'ZipAutomation Studios | Desarrollo Web & Automatización Digital',
  description: 'Creamos experiencias digitales elegantes, modernas y robustas. Desarrollo web, automatizaciones, arquitectura en la nube y marketing digital para PyMEs.',
  generator: 'v0.app',
  keywords: ['desarrollo web', 'automatización digital', 'cloud', 'marketing digital', 'diseño web', 'web development', 'digital automation'],
  authors: [{ name: 'ZipAutomation Studios' }],
  openGraph: {
    title: 'ZipAutomation Studios | Desarrollo Web & Automatización Digital',
    description: 'Tu socio tecnológico integral para desarrollo web, automatizaciones y arquitectura en la nube.',
    type: 'website',
    locale: 'es_ES',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZipAutomation Studios',
    description: 'Desarrollo web elegante, moderno y robusto.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f0a1f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased`}>
        <BackgroundSvg />
        {/* z-index:3 keeps all page content (text, cards, images) above the dragon */}
        <LanguageProvider>
          <div style={{ position: 'relative', zIndex: 3 }}>
            {children}
          </div>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}

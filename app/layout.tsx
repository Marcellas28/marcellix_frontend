import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import TVProvider from '@/components/TVProvider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Marcellix Stream - Premium TV & Movies',
  description: 'Watch your favorite movies and TV shows on Marcellix Stream, powered by Indeje Stream. Premium content optimized for Smart TV viewing.',
  generator: 'v0.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    userScalable: false,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.jpeg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <TVProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </TVProvider>
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { siteConfig } from '@/lib/data'
import { Providers } from '@/components/Providers'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-goyalsgit.vercel.app'),
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.description,
  keywords: [
    'Devansh Goyal',
    'portfolio',
    'data science',
    'AI developer',
    'machine learning',
    'full-stack developer',
    'LNMIIT',
    'BookFlow',
    'DrishtiQ',
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    type: 'website',
    url: 'https://portfolio-goyalsgit.vercel.app',
    images: [
      {
        url: '/projects/bookflow/home.png',
        width: 1200,
        height: 630,
        alt: 'Devansh Goyal - Data Science & AI Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: ['/projects/bookflow/home.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

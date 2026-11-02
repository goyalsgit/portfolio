import type { Metadata } from 'next'
import { siteConfig } from '@/lib/data'
import { Providers } from '@/components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.description,
  keywords: [
    'Devansh Goyal',
    'portfolio',
    'software engineer',
    'full-stack developer',
    'AI engineer',
    'LNMIIT',
    'BookFlow',
    'DrishtiQ',
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    type: 'website',
    images: ['/projects/bookflow/home.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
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

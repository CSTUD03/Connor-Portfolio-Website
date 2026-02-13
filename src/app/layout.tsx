import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Connor J. Studulski | Supply Chain & Information Systems',
  description: 'ASU student pursuing dual degrees in Supply Chain Management and Computer Information Systems. Competitive bagpiper, world traveler, and outdoor enthusiast.',
  keywords: ['Connor Studulski', 'Supply Chain', 'Computer Information Systems', 'ASU', 'Arizona State University', 'Bagpiper'],
  authors: [{ name: 'Connor J. Studulski' }],
  openGraph: {
    title: 'Connor J. Studulski | Supply Chain & Information Systems',
    description: 'ASU student pursuing dual degrees in Supply Chain Management and Computer Information Systems.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Connor J. Studulski',
    description: 'Supply Chain & CIS student at ASU | Competitive Bagpiper | World Traveler',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

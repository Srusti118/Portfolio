import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Geist_Mono, Wix_Madefor_Display, Wix_Madefor_Text } from 'next/font/google'
import './globals.css'

const madeforDisplay = Wix_Madefor_Display({
  subsets: ['latin'],
  variable: '--font-display',
})

const madeforText = Wix_Madefor_Text({
  subsets: ['latin'],
  variable: '--font-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Srusti Patel — Full Stack Engineer',
  description:
    'Portfolio of Srusti Deepak Patel — Full Stack Engineer, former Tezi App Intern, and Co-Founder of BinaryBrains. Resilient web systems, offline-first PWAs, and real-time protocols.',
  openGraph: {
    title: 'Srusti Patel — Full Stack Engineer',
    description:
      'Building resilient web systems and high-craft interfaces from first commit to production.',
    type: 'website',
  },
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps): React.ReactElement {
  return (
    <html
      lang="en"
      className={`${madeforDisplay.variable} ${madeforText.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111115] antialiased selection:bg-[#116dff] selection:text-white">
        {children}
      </body>
    </html>
  )
}

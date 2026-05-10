import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'ContentRepurpose AI — One piece of content. Every platform.',
  description: 'Paste a URL or upload a transcript. Get back 10 tweets, 5 LinkedIn posts, 1 newsletter draft, and 1 video short — fully formatted and ready to post.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background text-text antialiased">{children}</body>
    </html>
  )
}

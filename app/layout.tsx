import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ClientLayout } from './ClientLayout'
import './globals.css'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Recipe Finder & Blog Generator',
  description: 'Transform your cooking and writing with the power of AI. Generate personalized recipes from your ingredients and create compelling blog content effortlessly.',
  keywords: ['AI', 'recipes', 'blog', 'content generation', 'cooking', 'writing'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
          <ClientLayout>{children}

            <Toaster closeButton={true} duration={1500} position='bottom-right'/>
          </ClientLayout>
        </div>
      </body>
    </html>
  )
}
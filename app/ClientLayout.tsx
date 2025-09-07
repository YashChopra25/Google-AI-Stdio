'use client'

import { AuthProvider } from '@/components/AuthProvider'
import { Navigation } from '@/components/Navigation'
import { useAuth } from '@/components/AuthProvider'

function AppContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading AI Kitchen...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Navigation />
      {children}
    </>
  )
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AppContent>{children}</AppContent>
    </AuthProvider>
  )
}
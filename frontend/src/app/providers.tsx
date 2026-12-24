import { type ReactNode } from 'react'
import { Toaster } from 'sonner'
import { ThemeProvider } from '@/app/ThemeContext'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{ className: 'font-sans' }}
      />
    </ThemeProvider>
  )
}

'use client'

import { SessionProvider } from 'next-auth/react'
import { Providers } from './providers'
import { UIProvider } from './components/ui/UIContext'
import { PulseProvider } from './components/pulse/pulse.store'

export function ClientProviders({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      <Providers>
        <UIProvider>
          <PulseProvider>
            {children}
          </PulseProvider>
        </UIProvider>
      </Providers>
    </SessionProvider>
  )
}

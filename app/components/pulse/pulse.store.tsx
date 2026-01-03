'use client'

import { createContext, useContext, useState } from 'react'

type Filters = {
  protocols: string[]
  focusPopular: boolean
  filterLowCap: boolean
}

type PulseContextType = {
  filters: Filters
  setFilters: (f: Filters) => void
}

const PulseContext = createContext<PulseContextType | null>(null)

export function PulseProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<Filters>({
    protocols: [],
    focusPopular: true,
    filterLowCap: true,
  })

  return (
    <PulseContext.Provider value={{ filters, setFilters }}>
      {children}
    </PulseContext.Provider>
  )
}

export function usePulse() {
  const ctx = useContext(PulseContext)
  if (!ctx) throw new Error('usePulse must be used inside PulseProvider')
  return ctx
}

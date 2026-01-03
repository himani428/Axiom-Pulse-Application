'use client'

import { createContext, useContext, useState } from 'react'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from './store'   // adjust path if needed

type AuthMode = 'signup' | 'login' | null

export type UIContextType = {
  // auth
  authOpen: boolean
  authMode: AuthMode
  openSignup: () => void
  openLogin: () => void
  closeAuth: () => void

  // sol dropdown
  solOpen: boolean
  toggleSol: () => void
  closeSol: () => void

  searchOpen: boolean
  openSearch: () => void
  closeSearch: () => void
}

const UIContext = createContext<UIContextType | null>(null)

export function Providers({ children }: { children: React.ReactNode }) {
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>(null)
  const [solOpen, setSolOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const value: UIContextType = {
    authOpen,
    authMode,

    openSignup() {
      setAuthMode('signup')
      setAuthOpen(true)
    },

    openLogin() {
      setAuthMode('login')
      setAuthOpen(true)
    },

    closeAuth() {
      setAuthOpen(false)
      setAuthMode(null)
    },

    solOpen,

    toggleSol() {
      setSolOpen(v => !v)
    },

    closeSol() {
      setSolOpen(false)
    },
    searchOpen,

    openSearch() {
      setSearchOpen(true)
    },
    closeSearch() {
      setSearchOpen(false)
    },

  }

  return (
    <ReduxProvider store={store}>
      <UIContext.Provider value={value}>
        {children}
      </UIContext.Provider>
    </ReduxProvider>
  )
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used inside Providers')
  return ctx
}

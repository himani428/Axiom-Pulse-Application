'use client'
import { createContext, useContext, useState } from 'react'

type UIState = {
  signupOpen: boolean
  loginOpen: boolean
  solOpen: boolean
  openSignup: () => void
  closeSignup: () => void
  toggleSol: () => void
  closeAll: () => void
}

const UIContext = createContext<UIState | null>(null)

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [signupOpen, setSignupOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [solOpen, setSolOpen] = useState(false)

  return (
    <UIContext.Provider
      value={{
        signupOpen,
        loginOpen,
        solOpen,
        openSignup: () => {
          setSignupOpen(true)
          setSolOpen(false)
        },
        closeSignup: () => setSignupOpen(false),
        toggleSol: () => setSolOpen(v => !v),
        closeAll: () => {
          setSignupOpen(false)
          setLoginOpen(false)
          setSolOpen(false)
        }
      }}
    >
      {children}
    </UIContext.Provider>
  )
}

export const useUI = () => useContext(UIContext)!

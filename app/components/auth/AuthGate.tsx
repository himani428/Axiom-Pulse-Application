'use client'

import { useEffect } from 'react'
import { useUI } from 'app/providers'
import { useSession } from 'next-auth/react'

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const { authOpen, openSignup } = useUI()

  const isLoggedIn = !!session

  useEffect(() => {
    if (isLoggedIn) return

    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement

      if (
        target.closest('.signup-card') ||
        target.closest('.modal-center') ||
        target.closest('.navbar') ||
        target.closest('button') ||
        target.closest('input')
      ) {
        return
      }

      if (!authOpen) {
        openSignup()
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [authOpen, openSignup, isLoggedIn])

  return <>{children}</>
}

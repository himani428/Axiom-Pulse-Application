'use client'

import { Navbar } from './components/layout/Navbar'
import { PulseHeader } from './components/layout/PulseHeader'
import { Board } from './components/pulse/Board'
import { Footer } from './components/layout/Footer'

import { SignupModal } from './components/auth/SignupModal'
import { LoginModal } from './components/auth/LoginModal'
import { AuthGate } from './components/auth/AuthGate'

export default function ClientPage() {
  return (
    <AuthGate>
      <Navbar />
      <PulseHeader />
      <Board />
      <Footer />

      <SignupModal />
      <LoginModal />
    </AuthGate>
  )
}

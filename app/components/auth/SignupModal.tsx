'use client'

import { useUI } from 'app/providers'
import { createPortal } from 'react-dom'
import { signIn } from 'next-auth/react'
import { useState } from 'react'

export function SignupModal() {
  const { authOpen, authMode, closeAuth, openLogin } = useUI()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!authOpen || authMode !== 'signup') return null

  async function submit() {
    await signIn('credentials', {
      email,
      password,
      mode: 'signup',
      redirect: false
    })
    closeAuth()
  }

  return createPortal(
    <>
      <div className="modal-backdrop" onClick={closeAuth} />

      <div
        className="modal-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="signup-card">
          <button
            className="signup-close"
            onClick={closeAuth}
          >
            ×
          </button>

          <h2 className="signup-title">Sign Up</h2>

          <label className="signup-label">Email</label>
          <input
            className="signup-input"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter email"
          />

          <label className="signup-label">Password</label>
          <input
            className="signup-input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Create password"
          />

          <input
            className="signup-input"
            placeholder="Invite code (optional)"
          />

          <button
            className="signup-primary"
            onClick={submit}
          >
            Sign Up
          </button>

          <div className="signup-divider">
            <span>Or Sign Up</span>
          </div>

          <button
            className="signup-oauth google"
            onClick={() => signIn('google')}
          >
            Continue with Google
          </button>

          <button className="signup-oauth apple">
            Continue with Apple
          </button>

          <p className="signup-footer">
            Already have an account?{' '}
            <span
              className="signup-link"
              onClick={() => {
                closeAuth()
                openLogin()
              }}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </>,
    document.body
  )
}

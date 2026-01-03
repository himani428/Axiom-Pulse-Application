'use client'

import { useUI } from 'app/providers'
import { createPortal } from 'react-dom'
import { signIn } from 'next-auth/react'
import { useState } from 'react'

export function LoginModal() {
  const { authOpen, authMode, closeAuth, openSignup } = useUI()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!authOpen || authMode !== 'login') return null

  async function submit() {
    await signIn('credentials', {
      email,
      password,
      mode: 'login',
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

          <h2 className="signup-title">Login</h2>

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
            placeholder="Enter password"
          />

          <button
            className="signup-primary"
            onClick={submit}
          >
            Login
          </button>

          <div className="signup-divider">
            <span>Or Login</span>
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
            Don’t have an account?{' '}
            <span
              className="signup-link"
              onClick={() => {
                closeAuth()
                openSignup()
              }}
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </>,
    document.body
  )
}

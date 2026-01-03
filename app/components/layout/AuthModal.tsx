'use client'
import { useUI } from 'app/providers'

export function AuthModal() {
  const { authOpen, authMode, closeAuth } = useUI()
  if (!authOpen) return null

  return (
    <div className="modal-backdrop" onClick={closeAuth}>
      <div className="auth-modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={closeAuth}>×</button>

        <h2>{authMode === 'signup' ? 'Sign Up' : 'Login'}</h2>

        <input placeholder="Enter email" />
        {authMode === 'signup' && (
          <input placeholder="Invite code (optional)" />
        )}

        <button className="btn btn-primary full">
          {authMode === 'signup' ? 'Sign Up' : 'Login'}
        </button>

        <div className="divider">Or Sign Up</div>

        <button className="oauth google">Continue with Google</button>
        <button className="oauth apple">Continue with Apple</button>

        <p className="switch">
          Already have an account? <span>Login</span>
        </p>
      </div>
    </div>
  )
}

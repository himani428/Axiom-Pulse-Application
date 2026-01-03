'use client'

import { useUI } from 'app/providers'

export function Navbar() {
  const {
    openSignup,
    openLogin,
    toggleSol,
    solOpen,
    closeSol,
    openSearch
  } = useUI()

  const links = [
    'Discover',
    'Pulse',
    'Trackers',
    'Perpetuals',
    'Yield',
    'Vision',
    'Portfolio',
    'Rewards'
  ]

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="logo" />

      {/* Center links */}
      <div className="nav-links">
        {links.map(link => (
          <span
            key={link}
            className={`nav-link ${link === 'Pulse' ? 'active' : ''}`}
          >
            {link}
          </span>
        ))}
      </div>

      {/* Right actions */}
      <div className="nav-actions">
        {/* Search */}
        <div
          className="icon-btn search"
          onClick={openSearch}
        >
          🔍
        </div>

        {/* SOL Dropdown */}
        <div className="sol-wrapper">
          <div
            className="sol-dropdown"
            onClick={(e) => {
              e.stopPropagation()
              toggleSol()
            }}
          >
            <span className="sol-icon">
              <span />
              <span />
              <span />
            </span>
            <span className="sol-text">SOL</span>
            <span className="caret">▾</span>
          </div>

          {solOpen && (
            <div className="sol-menu">
              <div className="sol-item" onClick={closeSol}>
                <span className="dot green" />
                Solana
              </div>
              <div className="sol-item" onClick={closeSol}>
                <span className="dot yellow" />
                BNB
              </div>
            </div>
          )}
        </div>

        {/* Auth */}
        <button className="btn btn-primary" onClick={openSignup}>
          Sign up
        </button>
        <button className="btn btn-secondary" onClick={openLogin}>
          Login
        </button>
      </div>
    </div>
  )
}

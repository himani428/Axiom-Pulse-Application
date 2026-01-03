'use client'
import { useUI } from 'app/providers'

export function SolDropdown() {
  const { solOpen, toggleSol, closeSol } = useUI()

  return (
    <div className="sol-wrapper">
      <div className="sol-dropdown" onClick={toggleSol}>
        SOL ▾
      </div>

      {solOpen && (
        <div className="sol-menu">
          <div className="sol-item" onClick={closeSol}>Solana</div>
          <div className="sol-item" onClick={closeSol}>BNB</div>
        </div>
      )}
    </div>
  )
}

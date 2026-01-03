'use client'

import { useEffect, useRef, useState } from 'react'
import { FiltersModal } from '../pulse/FiltersModal'
import { DisplayDropdown } from '../pulse/DisplayDropdown'

export function PulseHeader() {
  const [displayOpen, setDisplayOpen] = useState(false)
  const [walletOpen, setWalletOpen] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const displayBtnRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <div className="pulse-header">
        <div className="pulse-left">
          <h1>Pulse</h1>

          <div className="pulse-icons">
            <div className="icon-circle">
              <span className="bars"><i /><i /><i /></span>
            </div>
            <div className="icon-circle cube">⬢</div>
          </div>
        </div>

        <div className="pulse-toolbar">
          {/* FILTERS */}
          <div className="icon-circle" onClick={() => setFiltersOpen(true)}>?</div>

          {/* DISPLAY */}
          <button
            ref={displayBtnRef}
            className="display-btn"
            onClick={() => setDisplayOpen(v => !v)}
          >
            <span className="list-icon"><i /><i /><i /></span>
            Display <span className="caret">▾</span>
          </button>

          <div className="icon-circle">🔖</div>
          <div className="icon-circle">▦</div>
          <div className="icon-circle">🔊</div>
          <div className="icon-circle">⚙</div>

          <div className="wallet-pill">
            <span>0</span>
            <span className="dot" />
            <span>0</span>
            <span className="caret">▾</span>
          </div>
        </div>
      </div>

      {/* FLOATING UI */}
      <DisplayDropdown
        open={displayOpen}
        onClose={() => setDisplayOpen(false)}
      />

      <FiltersModal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
      />
    </>
  )
}

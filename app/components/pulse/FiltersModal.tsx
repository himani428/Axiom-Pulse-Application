'use client'

import { createPortal } from 'react-dom'
import { usePulse } from './pulse.store'
import { useState } from 'react'

const ALL_PROTOCOLS = [
  'Pump','Bonk','Bags','Moonshot','Candle','Believe','Heaven','Daos.fun','Sugar'
]

export function FiltersModal({
  open,
  onClose
}: {
  open: boolean
  onClose: () => void
}) {
  const { filters, setFilters } = usePulse()
  const [local, setLocal] = useState(filters)

  if (!open) return null

  function toggleProtocol(p: string) {
    setLocal(l => ({
      ...l,
      protocols: l.protocols.includes(p)
        ? l.protocols.filter(x => x !== p)
        : [...l.protocols, p]
    }))
  }

  function apply() {
    setFilters(local)
    onClose()
  }

  return createPortal(
    <>
      <div className="modal-backdrop" onClick={onClose} />

      <div className="filters-modal" onClick={e => e.stopPropagation()}>
        <header>
          <h2>Filters</h2>
          <button onClick={onClose}>×</button>
        </header>

        <nav className="filter-tabs">
          <span className="active">New Pairs 2</span>
          <span>Final Stretch 4</span>
          <span>Migrated 4</span>
        </nav>

        <div className="protocols">
          {ALL_PROTOCOLS.map(p => (
            <button
              key={p}
              className={local.protocols.includes(p) ? 'active' : ''}
              onClick={() => toggleProtocol(p)}
            >
              {p}
            </button>
          ))}
        </div>

        <p className="desc">
          Apply our recommended Pulse filters and Display Settings to help you get started.
          These hide risky tokens and show only what you need.
        </p>

        <label>
          <input
            type="checkbox"
            checked={local.focusPopular}
            onChange={e =>
              setLocal({ ...local, focusPopular: e.target.checked })
            }
          />
          Focus on popular launch platforms
        </label>

        <label>
          <input
            type="checkbox"
            checked={local.filterLowCap}
            onChange={e =>
              setLocal({ ...local, filterLowCap: e.target.checked })
            }
          />
          Filter out new tokens with low market cap
        </label>

        <footer>
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={apply}>
            Apply Settings
          </button>
        </footer>
      </div>
    </>,
    document.body
  )
}

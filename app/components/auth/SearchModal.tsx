'use client'

import { createPortal } from 'react-dom'
import { useUI } from 'app/providers'
import { useState } from 'react'

export function SearchModal() {
  const { searchOpen, closeSearch } = useUI()
  const [query, setQuery] = useState('')

  if (!searchOpen) return null

  function submit() {
    if (!query.trim()) return
    console.log('Search:', query)
    closeSearch()
  }

  return createPortal(
    <>
      <div className="modal-backdrop" onClick={closeSearch} />

      <div className="modal-center" onClick={e => e.stopPropagation()}>
        <div className="signup-card">
          <button className="signup-close" onClick={closeSearch}>×</button>

          <h2 className="signup-title">Search</h2>

          <input
            className="signup-input"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="Search token, pair, address..."
          />
        </div>
      </div>
    </>,
    document.body
  )
}

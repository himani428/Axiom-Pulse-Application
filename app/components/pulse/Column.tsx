'use client'

import { useMemo, useState, useEffect } from 'react'

type Token = {
  name: string
  price: number
}

export function Column({
  title,
  count,
  tokens
}: {
  title: string
  count: number
  tokens: Token[]
}) {
  // 🔁 sort direction state
  const [asc, setAsc] = useState(true)

  // 🔢 sorted tokens (memoized)
  const [hydrated, setHydrated] = useState(false)

useEffect(() => {
  setHydrated(true)
}, [])

const sortedTokens = useMemo(() => {
  if (!hydrated) return tokens // IMPORTANT
  return [...tokens].sort((a, b) =>
    asc ? a.price - b.price : b.price - a.price
  )
}, [tokens, asc, hydrated])


  return (
    <div className="column">
      {/* HEADER */}
      <div className="column-header">
        <div className="title">
          {title} <span className="count">⚡ {count}</span>
        </div>

        <div className="controls">
          <span className="pill active">P1</span>
          <span className="pill">P2</span>
          <span className="pill">P3</span>

          {/* SORT BUTTON */}
          <button
            className="sort-btn"
            onClick={() => setAsc(v => !v)}
            title={asc ? 'Sort Descending' : 'Sort Ascending'}
          >
            {asc ? '↑↓' : '↓↑'}
          </button>
        </div>
      </div>

      {/* BODY */}
      <div className="column-body">
        {sortedTokens.map(t => (
          <div key={t.name} className="row">
            <span className="token">{t.name}</span>
            <span className="price">${t.price.toFixed(3)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

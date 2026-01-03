'use client'

import { useMockPrices } from 'app/hooks/useMockPrices'
import { useSelector } from 'react-redux'
import type { RootState } from 'app/store'
import { Column } from './Column'

export function Board() {
  
  useMockPrices() // 👈 MUST RUN

  const tokens = useSelector((s: RootState) => s.pulse.tokens)

  return (
    <div className="board" style={{ minHeight: 'calc(100vh - 240px)' }}>
      <Column title="New Pairs" count={111} tokens={tokens} />
      <Column title="Final Stretch" count={8} tokens={tokens} />
      <Column title="Migrated" count={0} tokens={tokens} />
    </div>
  )
}

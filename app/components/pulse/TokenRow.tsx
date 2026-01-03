'use client'
import type { Token } from '../../store/pulseSlice'
import clsx from 'clsx'

export function TokenRow({ token }: { token: Token }) {
  return (
    <div className="row">
      <span>{token.name}</span>

      <span
        className={clsx(
          'price',
          token.change > 0 && 'up',
          token.change < 0 && 'down'
        )}
      >
        ${token.price.toFixed(3)}
      </span>
    </div>
  )
}

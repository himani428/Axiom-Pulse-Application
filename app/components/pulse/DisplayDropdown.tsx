'use client'

import { useEffect, useRef } from 'react'

export function DisplayDropdown({
  open,
  onClose
}: {
  open: boolean
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    if (open) document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="display-dropdown-wrapper">
      <div ref={ref} className="display-dropdown">
        <h4>Metrics</h4>

        <div className="segmented">
          <button>MC 77K Small</button>
          <button className="active">MC 77K Large</button>
        </div>

        <h4>Quick Buy</h4>
        <div className="segmented">
          <button className="active">Small</button>
          <button>Large</button>
          <button>Mega</button>
          <button>Ultra</button>
        </div>

        <h4>Layout</h4>
        <div className="tabs">
          <button className="active">Layout</button>
          <button>Metrics</button>
          <button>Row</button>
          <button>Extras</button>
        </div>

        <label className="checkbox">
          <input type="checkbox" /> Show Search Bar
        </label>

        <label className="checkbox">
          <input type="checkbox" /> No Decimals
        </label>
      </div>
    </div>
  )
}

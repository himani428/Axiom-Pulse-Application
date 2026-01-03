'use client'

import { useState } from 'react'

export function Footer() {
  const [presetOpen, setPresetOpen] = useState(false)
  const [regionOpen, setRegionOpen] = useState(false)

  return (
    <footer className="footer">
      {/* LEFT */}
      <div className="footer-left">
        <button
          className="footer-pill primary"
          onClick={() => setPresetOpen(v => !v)}
        >
          PRESET 1 ▾
        </button>

        {presetOpen && (
          <div className="footer-menu">
            <button>Preset 1</button>
            <button>Preset 2</button>
            <button>Preset 3</button>
          </div>
        )}

        <div className="footer-pill">
          <span>0</span>
          <span className="dot" />
          <span>0</span>
        </div>
      </div>

      {/* CENTER */}
      <div className="footer-center">
        <button className="footer-link">Wallet</button>
        <button className="footer-link">Twitter</button>
        <button className="footer-link">Discover</button>
        <button className="footer-link active">Pulse</button>
        <button className="footer-link">PnL</button>

        <div className="balance">
          <span className="sol-icon-mini" />
          <span className="green">$132.32</span>
        </div>

        <div className="status disconnected">
          Disconnected
        </div>

        <div className="region">
          <button
            className="footer-link"
            onClick={() => setRegionOpen(v => !v)}
          >
            GLOBAL ▾
          </button>

          {regionOpen && (
            <div className="footer-menu">
              <button>GLOBAL</button>
              <button>US</button>
              <button>EU</button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div className="footer-right">
        <button className="icon-circle">📄</button>
        <button className="icon-circle">🔔</button>
        <button className="icon-circle">❓</button>
        <button className="icon-circle">💬</button>
        <button className="icon-circle">✖</button>
        <button className="icon-circle">Docs</button>
      </div>
    </footer>
  )
}

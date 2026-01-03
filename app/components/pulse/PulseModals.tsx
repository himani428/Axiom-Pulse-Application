// 'use client'

// import { useUI } from 'app/providers'
// import { createPortal } from 'react-dom'

// export function PulseModals() {
//   const { pulseModal, closePulseModal } = useUI()

//   if (!pulseModal) return null

//   return createPortal(
//     <>
//       <div className="modal-backdrop" onClick={closePulseModal} />

//       <div className="modal-center">
//         {pulseModal === 'display' && <div>DISPLAY SETTINGS</div>}
//         {pulseModal === 'filters' && <div>FILTERS</div>}
//         {pulseModal === 'blacklist' && <div>BLACKLIST</div>}
//         {pulseModal === 'alerts' && <div>ALERTS</div>}
//         {pulseModal === 'hotkeys' && <div>HOTKEYS</div>}
//         {pulseModal === 'sniper' && <div>SNIPER SETTINGS</div>}
//       </div>
//     </>,
//     document.body
//   )
// }

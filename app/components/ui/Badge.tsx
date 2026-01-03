'use client'
export function Badge({ label, active }: { label: string; active?: boolean }) {
  return <span className={`badge ${active ? 'active' : ''}`}>{label}</span>
}

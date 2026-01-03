'use client'
export function SkeletonRow() {
  return (
    <div className="px-4 py-3 animate-pulse flex justify-between">
      <div className="h-4 w-20 bg-white/10 rounded" />
      <div className="h-4 w-16 bg-white/10 rounded" />
    </div>
  )
}

'use client'
export function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

export function formatPrice(n: number) {
  return `$${n.toFixed(3)}`
}

'use client'

interface PercentageDeltaProps {
  value: number  // decimal, e.g. 0.23 = 23%
  className?: string
  showSign?: boolean
}

export function PercentageDelta({ value, className = '', showSign = true }: PercentageDeltaProps) {
  const pct = Math.round(value * 100)
  const sign = pct > 0 ? '+' : ''
  const color =
    pct > 0
      ? 'text-[#16A34A]'
      : pct < 0
      ? 'text-[#DC2626]'
      : 'text-[#D97706]'

  return (
    <span className={`font-mono ${color} ${className}`}>
      {showSign ? sign : ''}{pct}%
    </span>
  )
}

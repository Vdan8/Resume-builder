'use client'

import { AnimatedNumber } from './AnimatedNumber'

interface CurrencyDisplayProps {
  amount: number
  symbol: string
  animated?: boolean
  className?: string
  decimals?: number
}

export function CurrencyDisplay({
  amount,
  symbol,
  animated = false,
  className = '',
  decimals = 0,
}: CurrencyDisplayProps) {
  if (animated) {
    return (
      <AnimatedNumber
        value={amount}
        prefix={symbol}
        decimals={decimals}
        className={className}
      />
    )
  }

  return (
    <span className={className}>
      {symbol}
      {Math.round(amount).toLocaleString()}
    </span>
  )
}

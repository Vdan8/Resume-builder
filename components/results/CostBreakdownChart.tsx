'use client'

import { motion } from 'framer-motion'
import { ComparisonResult } from '@/types'
import { MonthlyCosts } from '@/types'

const COST_LABELS: (keyof Omit<MonthlyCosts, 'total'>)[] = [
  'rent',
  'groceries',
  'transport',
  'utilities',
  'diningOut',
  'healthcare',
  'gym',
  'discretionary',
]

const COST_DISPLAY_LABELS: Record<string, string> = {
  rent: 'Rent',
  groceries: 'Groceries',
  transport: 'Transport',
  utilities: 'Utilities',
  diningOut: 'Dining Out',
  healthcare: 'Healthcare',
  gym: 'Gym',
  discretionary: 'Discretionary',
}

interface CostRowProps {
  label: string
  sourceValue: number
  targetValue: number
  sourceFx: number
  targetFx: number
  sourceSymbol: string
  targetSymbol: string
  maxUSD: number
  delay: number
}

function CostRow({
  label,
  sourceValue,
  targetValue,
  sourceFx,
  targetFx,
  sourceSymbol,
  targetSymbol,
  maxUSD,
  delay,
}: CostRowProps) {
  const sourceUSD = sourceFx > 0 ? sourceValue / sourceFx : 0
  const targetUSD = targetFx > 0 ? targetValue / targetFx : 0
  const sourcePct = maxUSD > 0 ? Math.min((sourceUSD / maxUSD) * 100, 100) : 0
  const targetPct = maxUSD > 0 ? Math.min((targetUSD / maxUSD) * 100, 100) : 0

  if (sourceValue === 0 && targetValue === 0) return null

  return (
    <div className="space-y-1.5 py-2 border-b border-[#E4E2DC]/50 last:border-0">
      <p className="text-xs text-[#6B6960] font-medium">{label}</p>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-5 bg-[#F5F4F0] rounded overflow-hidden relative">
          <motion.div
            className="absolute left-0 top-0 h-full rounded bg-[#2563EB]"
            initial={{ width: 0 }}
            animate={{ width: `${sourcePct}%` }}
            transition={{ delay, duration: 0.6, ease: 'easeOut' }}
          />
        </div>
        <div className="w-28 text-xs font-mono text-[#2563EB] text-right shrink-0">
          {sourceSymbol}{Math.round(sourceValue).toLocaleString()}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-5 bg-[#F5F4F0] rounded overflow-hidden relative">
          <motion.div
            className="absolute left-0 top-0 h-full rounded bg-[#7C3AED]"
            initial={{ width: 0 }}
            animate={{ width: `${targetPct}%` }}
            transition={{ delay: delay + 0.05, duration: 0.6, ease: 'easeOut' }}
          />
        </div>
        <div className="w-28 text-xs font-mono text-[#7C3AED] text-right shrink-0">
          {targetSymbol}{Math.round(targetValue).toLocaleString()}
        </div>
      </div>
    </div>
  )
}

interface CostBreakdownChartProps {
  result: ComparisonResult
}

export function CostBreakdownChart({ result }: CostBreakdownChartProps) {
  const { source, target } = result
  const sourceFx = source.fxRate
  const targetFx = target.fxRate

  // Find the max USD value for bar scaling
  const allUSD = COST_LABELS.map((key) => {
    const sv = source.monthlyCosts[key] as number
    const tv = target.monthlyCosts[key] as number
    return Math.max(
      sourceFx > 0 ? sv / sourceFx : 0,
      targetFx > 0 ? tv / targetFx : 0
    )
  })
  const maxUSD = Math.max(...allUSD, 1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className="bg-white rounded-2xl border border-[#E4E2DC] p-6"
    >
      <h3 className="font-semibold text-[#1C1B18] mb-1">Cost of Living Breakdown</h3>
      <p className="text-xs text-[#9B9890] mb-1">Monthly costs — bars scaled to USD equivalent</p>

      <div className="flex gap-4 mb-4 mt-2">
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-3 h-3 rounded-sm bg-[#2563EB] inline-block" />
          <span className="text-[#6B6960]">{source.city.name}</span>
        </span>
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-3 h-3 rounded-sm bg-[#7C3AED] inline-block" />
          <span className="text-[#6B6960]">{target.city.name}</span>
        </span>
      </div>

      <div>
        {COST_LABELS.map((key, i) => (
          <CostRow
            key={key}
            label={COST_DISPLAY_LABELS[key] ?? key}
            sourceValue={source.monthlyCosts[key] as number}
            targetValue={target.monthlyCosts[key] as number}
            sourceFx={sourceFx}
            targetFx={targetFx}
            sourceSymbol={source.city.currencySymbol}
            targetSymbol={target.city.currencySymbol}
            maxUSD={maxUSD}
            delay={0.1 + i * 0.04}
          />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-[#E4E2DC] flex justify-between">
        <div>
          <p className="text-xs text-[#9B9890]">Total monthly costs</p>
          <p className="font-mono font-semibold text-[#2563EB]">
            {source.city.currencySymbol}{Math.round(source.monthlyCosts.total).toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#9B9890]">Total monthly costs</p>
          <p className="font-mono font-semibold text-[#7C3AED]">
            {target.city.currencySymbol}{Math.round(target.monthlyCosts.total).toLocaleString()}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

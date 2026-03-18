'use client'

import { motion } from 'framer-motion'
import { ComparisonResult } from '@/types'

interface SavingsComparisonProps {
  result: ComparisonResult
}

export function SavingsComparison({ result }: SavingsComparisonProps) {
  const { source, target, savingsDelta } = result
  const maxSavings = Math.max(
    Math.abs(source.monthlySavings),
    Math.abs(target.monthlySavings),
    1
  )

  const sourcePct = Math.min((Math.abs(source.monthlySavings) / maxSavings) * 100, 100)
  const targetPct = Math.min((Math.abs(target.monthlySavings) / maxSavings) * 100, 100)

  function formatSavingsDelta() {
    if (Math.abs(savingsDelta) < 0.05) return 'similar savings'
    const pct = Math.round(Math.abs(savingsDelta) * 100)
    if (savingsDelta > 0) return `${pct}% more savings`
    return `${pct}% less savings`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.4 }}
      className="bg-white rounded-2xl border border-[#E4E2DC] p-6"
    >
      <h3 className="font-semibold text-[#1C1B18] mb-1">Monthly Savings Comparison</h3>
      <p className="text-xs text-[#9B9890] mb-5">
        {target.city.name} offers {formatSavingsDelta()} than {source.city.name}
      </p>

      <div className="space-y-4">
        {/* Source */}
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-sm text-[#1C1B18]">
              {source.city.flag} {source.city.name}
            </span>
            <span className={`font-mono text-sm ${source.monthlySavings < 0 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
              {source.monthlySavings < 0 ? '−' : '+'}{source.city.currencySymbol}
              {Math.round(Math.abs(source.monthlySavings)).toLocaleString()}
              /mo
            </span>
          </div>
          <div className="h-8 bg-[#F5F4F0] rounded-lg overflow-hidden">
            <motion.div
              className={`h-full rounded-lg ${source.monthlySavings < 0 ? 'bg-[#DC2626]' : 'bg-[#2563EB]'}`}
              initial={{ width: 0 }}
              animate={{ width: `${sourcePct}%` }}
              transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            />
          </div>
          <p className="text-xs text-[#9B9890] mt-1 font-mono">
            {source.savingsRate.toFixed(1)}% savings rate
          </p>
        </div>

        {/* Target */}
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="text-sm text-[#1C1B18]">
              {target.city.flag} {target.city.name}
            </span>
            <span className={`font-mono text-sm ${target.monthlySavings < 0 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
              {target.monthlySavings < 0 ? '−' : '+'}{target.city.currencySymbol}
              {Math.round(Math.abs(target.monthlySavings)).toLocaleString()}
              /mo
            </span>
          </div>
          <div className="h-8 bg-[#F5F4F0] rounded-lg overflow-hidden">
            <motion.div
              className={`h-full rounded-lg ${target.monthlySavings < 0 ? 'bg-[#DC2626]' : 'bg-[#7C3AED]'}`}
              initial={{ width: 0 }}
              animate={{ width: `${targetPct}%` }}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
            />
          </div>
          <p className="text-xs text-[#9B9890] mt-1 font-mono">
            {Math.max(0, target.savingsRate).toFixed(1)}% savings rate
          </p>
        </div>
      </div>
    </motion.div>
  )
}

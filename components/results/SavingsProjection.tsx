'use client'

import { motion } from 'framer-motion'
import { ComparisonResult } from '@/types'

interface SavingsProjectionProps {
  result: ComparisonResult
}

const YEARS = [1, 3, 5, 10]

export function SavingsProjection({ result }: SavingsProjectionProps) {
  const { source, target } = result
  const sourceMonthlySavings = Math.max(0, source.monthlySavings)
  const targetMonthlySavings = Math.max(0, target.monthlySavings)

  // Convert both to USD for comparison
  const sourceSavingsUSD = sourceMonthlySavings / (source.fxRate || 1)
  const targetSavingsUSD = targetMonthlySavings / (target.fxRate || 1)

  const maxProjection = Math.max(
    targetSavingsUSD * 12 * Math.max(...YEARS),
    sourceSavingsUSD * 12 * Math.max(...YEARS),
    1
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="bg-white rounded-2xl border border-[#E4E2DC] p-6"
    >
      <h3 className="font-semibold text-[#1C1B18] mb-1">Savings Projection</h3>
      <p className="text-xs text-[#9B9890] mb-5">Cumulative savings in USD equivalent (no investment returns)</p>

      <div className="space-y-3">
        {YEARS.map((year, i) => {
          const sourceCumUSD = sourceSavingsUSD * 12 * year
          const targetCumUSD = targetSavingsUSD * 12 * year
          const sourcePct = Math.min((sourceCumUSD / maxProjection) * 100, 100)
          const targetPct = Math.min((targetCumUSD / maxProjection) * 100, 100)

          return (
            <div key={year}>
              <p className="text-xs text-[#9B9890] mb-1.5">{year} year{year > 1 ? 's' : ''}</p>
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-4 bg-[#F5F4F0] rounded overflow-hidden">
                    <motion.div
                      className="h-full bg-[#2563EB] rounded"
                      initial={{ width: 0 }}
                      animate={{ width: `${sourcePct}%` }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-xs font-mono text-[#2563EB] w-20 text-right">
                    ${Math.round(sourceCumUSD).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-4 bg-[#F5F4F0] rounded overflow-hidden">
                    <motion.div
                      className="h-full bg-[#7C3AED] rounded"
                      initial={{ width: 0 }}
                      animate={{ width: `${targetPct}%` }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-xs font-mono text-[#7C3AED] w-20 text-right">
                    ${Math.round(targetCumUSD).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex gap-4 mt-4 pt-3 border-t border-[#E4E2DC]">
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-3 h-3 rounded-sm bg-[#2563EB] inline-block" />
          <span className="text-[#6B6960]">{source.city.name}</span>
        </span>
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-3 h-3 rounded-sm bg-[#7C3AED] inline-block" />
          <span className="text-[#6B6960]">{target.city.name}</span>
        </span>
      </div>
    </motion.div>
  )
}

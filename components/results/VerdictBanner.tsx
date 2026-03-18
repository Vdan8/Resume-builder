'use client'

import { motion } from 'framer-motion'
import { ComparisonResult } from '@/types'
import { PercentageDelta } from '@/components/ui/PercentageDelta'

const VERDICT_STYLES = {
  significantly_better: 'bg-[#DCFCE7] border border-[#16A34A]/20',
  better: 'bg-[#F0FDF4] border border-[#16A34A]/20',
  mixed: 'bg-[#FFFBEB] border border-[#D97706]/20',
  worse: 'bg-[#FEF2F2] border border-[#DC2626]/20',
  significantly_worse: 'bg-[#FEF2F2] border border-[#DC2626]/20',
}

interface VerdictBannerProps {
  result: ComparisonResult
}

export function VerdictBanner({ result }: VerdictBannerProps) {
  const { verdict, verdictText, purchasingPowerDelta, target } = result
  const targetSavings = result.target.monthlySavings
  const targetScore = result.target.lifestyleScore.total
  const targetCity = result.target.city

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className={`rounded-2xl p-6 sm:p-8 ${VERDICT_STYLES[verdict]}`}
    >
      <p className="font-instrument-serif text-xl sm:text-2xl text-[#1C1B18] leading-snug">
        {verdictText}
      </p>

      <div className="flex flex-wrap gap-6 mt-5">
        <div>
          <p className="text-xs text-[#6B6960] uppercase tracking-wider mb-1">Purchasing Power</p>
          <p className="font-mono text-xl font-medium">
            <PercentageDelta value={purchasingPowerDelta} />
          </p>
        </div>
        <div>
          <p className="text-xs text-[#6B6960] uppercase tracking-wider mb-1">Monthly Savings</p>
          <p className="font-mono text-xl font-medium text-[#1C1B18]">
            {targetCity.currencySymbol}
            {Math.round(targetSavings).toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#6B6960] uppercase tracking-wider mb-1">Lifestyle Score</p>
          <p className="font-mono text-xl font-medium text-[#1C1B18]">
            {targetScore}
            <span className="text-sm text-[#9B9890]">/100</span>
          </p>
        </div>
      </div>
    </motion.div>
  )
}

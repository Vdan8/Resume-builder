'use client'

import { motion } from 'framer-motion'
import { CityResult } from '@/types'
import { AnimatedNumber } from '@/components/ui/AnimatedNumber'
import { Tooltip } from '@/components/ui/Tooltip'

interface CityCardProps {
  result: CityResult
  accentColor: string
  delay?: number
}

function ScoreGauge({ score, color }: { score: number; color: string }) {
  const radius = 32
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference
  const scoreColor = score >= 75 ? '#16A34A' : score >= 50 ? '#D97706' : '#DC2626'

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="80" height="80" className="-rotate-90">
        <circle cx="40" cy="40" r={radius} fill="none" stroke="#E4E2DC" strokeWidth="6" />
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={scoreColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      <span
        className="absolute font-mono text-base font-bold"
        style={{ color: scoreColor }}
      >
        {score}
      </span>
    </div>
  )
}

export function CityCard({ result, accentColor, delay = 0 }: CityCardProps) {
  const { city, taxCalc, monthlyCosts, monthlySavings, lifestyleScore } = result
  const isNegativeSavings = monthlySavings < 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white rounded-2xl border-2 overflow-hidden"
      style={{ borderColor: accentColor }}
    >
      {/* Header */}
      <div
        className="px-6 py-4 flex items-center justify-between"
        style={{ backgroundColor: `${accentColor}10` }}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{city.flag}</span>
          <div>
            <h3 className="font-semibold text-[#1C1B18]">{city.name}</h3>
            <p className="text-xs text-[#9B9890]">{city.country}</p>
          </div>
        </div>
        <Tooltip content="Lifestyle quality score (0–100)">
          <ScoreGauge score={lifestyleScore.total} color={accentColor} />
        </Tooltip>
      </div>

      {/* Tax breakdown */}
      <div className="px-6 py-4 border-b border-[#E4E2DC] space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[#6B6960]">Gross Annual</span>
          <span className="font-mono text-[#1C1B18] font-medium">
            {city.currencySymbol}
            <AnimatedNumber value={taxCalc.grossAnnual} />
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#6B6960]">Income Tax</span>
          <span className="font-mono text-[#DC2626]">
            −{city.currencySymbol}
            <AnimatedNumber value={taxCalc.incomeTax} />
            <span className="text-xs text-[#9B9890] ml-1">
              ({(taxCalc.effectiveTaxRate * 100).toFixed(1)}%)
            </span>
          </span>
        </div>
        {taxCalc.socialSecurity > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-[#6B6960]">Social Security</span>
            <span className="font-mono text-[#DC2626]">
              −{city.currencySymbol}
              <AnimatedNumber value={taxCalc.socialSecurity} />
            </span>
          </div>
        )}
        {taxCalc.additionalLevies > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-[#6B6960]">Other Levies</span>
            <span className="font-mono text-[#DC2626]">
              −{city.currencySymbol}
              <AnimatedNumber value={taxCalc.additionalLevies} />
            </span>
          </div>
        )}
      </div>

      {/* Net income — hero */}
      <div className="px-6 py-4 border-b border-[#E4E2DC]">
        <p className="text-xs text-[#9B9890] uppercase tracking-wider mb-1">Net Monthly</p>
        <p className="font-instrument-serif text-3xl text-[#1C1B18]">
          {city.currencySymbol}
          <AnimatedNumber value={taxCalc.netMonthly} />
        </p>
        <p className="text-xs text-[#9B9890] mt-0.5 font-mono">
          ≈ ${Math.round(result.netMonthlyIncomePPP).toLocaleString()} USD (PPP)
        </p>
      </div>

      {/* Costs & savings */}
      <div className="px-6 py-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[#6B6960]">Monthly Costs</span>
          <span className="font-mono text-[#1C1B18]">
            {city.currencySymbol}
            <AnimatedNumber value={monthlyCosts.total} />
          </span>
        </div>
        <div className="flex justify-between text-sm items-center">
          <span className="text-[#6B6960]">Monthly Savings</span>
          <span
            className={`font-mono font-semibold ${
              isNegativeSavings ? 'text-[#DC2626]' : 'text-[#16A34A]'
            }`}
          >
            {isNegativeSavings ? '−' : ''}{city.currencySymbol}
            <AnimatedNumber value={Math.abs(monthlySavings)} />
          </span>
        </div>
        {isNegativeSavings && (
          <p className="text-xs text-[#DC2626] bg-red-50 rounded-lg px-3 py-2">
            Monthly expenses exceed take-home by {city.currencySymbol}
            {Math.round(Math.abs(monthlySavings)).toLocaleString()}
          </p>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-[#6B6960]">Savings Rate</span>
          <span className="font-mono text-[#1C1B18]">
            <AnimatedNumber
              value={Math.max(0, result.savingsRate)}
              decimals={1}
              suffix="%"
            />
          </span>
        </div>
      </div>
    </motion.div>
  )
}

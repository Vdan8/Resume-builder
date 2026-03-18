'use client'

import { motion } from 'framer-motion'
import { ComparisonResult } from '@/types'

interface BarProps {
  label: string
  value: number
  maxValue: number
  color: string
  symbol: string
  delay: number
  isDeduction?: boolean
}

function HorizontalBar({ label, value, maxValue, color, symbol, delay, isDeduction }: BarProps) {
  const pct = Math.min((Math.abs(value) / maxValue) * 100, 100)

  return (
    <div className="flex items-center gap-3 py-1.5">
      <div className="w-28 text-right text-xs text-[#6B6960] shrink-0">{label}</div>
      <div className="flex-1 relative h-6 bg-[#F5F4F0] rounded overflow-hidden">
        <motion.div
          className="absolute left-0 top-0 h-full rounded"
          style={{ backgroundColor: color, opacity: isDeduction ? 0.7 : 1 }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay, duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <div className="w-32 text-xs font-mono text-[#1C1B18] shrink-0">
        {isDeduction ? '−' : ''}{symbol}{Math.round(Math.abs(value)).toLocaleString()}
      </div>
    </div>
  )
}

interface TaxWaterfallChartProps {
  result: ComparisonResult
}

export function TaxWaterfallChart({ result }: TaxWaterfallChartProps) {
  const { source, target } = result
  const maxValue = Math.max(source.taxCalc.grossAnnual, target.taxCalc.grossAnnual)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className="bg-white rounded-2xl border border-[#E4E2DC] p-6"
    >
      <h3 className="font-semibold text-[#1C1B18] mb-1">Tax Breakdown</h3>
      <p className="text-xs text-[#9B9890] mb-5">Annual income vs deductions</p>

      <div className="space-y-1">
        {/* Source city */}
        <p className="text-xs font-medium text-[#2563EB] uppercase tracking-wider mb-2 mt-2">
          {source.city.flag} {source.city.name}
        </p>
        <HorizontalBar label="Gross" value={source.taxCalc.grossAnnual} maxValue={maxValue} color="#2563EB" symbol={source.city.currencySymbol} delay={0.1} />
        <HorizontalBar label="Income Tax" value={source.taxCalc.incomeTax} maxValue={maxValue} color="#2563EB" symbol={source.city.currencySymbol} delay={0.15} isDeduction />
        {source.taxCalc.socialSecurity > 0 && (
          <HorizontalBar label="Social Sec." value={source.taxCalc.socialSecurity} maxValue={maxValue} color="#2563EB" symbol={source.city.currencySymbol} delay={0.2} isDeduction />
        )}
        <HorizontalBar label="Net Annual" value={source.taxCalc.netAnnual} maxValue={maxValue} color="#1D4ED8" symbol={source.city.currencySymbol} delay={0.25} />

        {/* Target city */}
        <p className="text-xs font-medium text-[#7C3AED] uppercase tracking-wider mt-5 mb-2">
          {target.city.flag} {target.city.name}
        </p>
        <HorizontalBar label="Gross" value={target.taxCalc.grossAnnual} maxValue={maxValue} color="#7C3AED" symbol={target.city.currencySymbol} delay={0.3} />
        <HorizontalBar label="Income Tax" value={target.taxCalc.incomeTax} maxValue={maxValue} color="#7C3AED" symbol={target.city.currencySymbol} delay={0.35} isDeduction />
        {target.taxCalc.socialSecurity > 0 && (
          <HorizontalBar label="Social Sec." value={target.taxCalc.socialSecurity} maxValue={maxValue} color="#7C3AED" symbol={target.city.currencySymbol} delay={0.4} isDeduction />
        )}
        <HorizontalBar label="Net Annual" value={target.taxCalc.netAnnual} maxValue={maxValue} color="#6D28D9" symbol={target.city.currencySymbol} delay={0.45} />
      </div>

      <p className="text-xs text-[#9B9890] mt-4">
        Note: Tax calculations are approximate. Consult a tax professional for exact figures.
      </p>
    </motion.div>
  )
}

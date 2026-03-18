'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ComparisonResult } from '@/types'

interface NegotiationTargetProps {
  result: ComparisonResult
  offeredSalary?: number
}

export function NegotiationTarget({ result, offeredSalary }: NegotiationTargetProps) {
  const [showMath, setShowMath] = useState(false)
  const { target, minimumTargetSalary, idealTargetSalary } = result
  const city = target.city

  const offeredMonthly = offeredSalary ? offeredSalary / 12 : target.taxCalc.grossAnnual / 12

  const isAboveMinimum = offeredMonthly >= minimumTargetSalary
  const isAboveIdeal = offeredMonthly >= idealTargetSalary

  let verdict: string
  if (isAboveIdeal) {
    verdict = 'This salary is above the "upgrade" threshold — excellent offer.'
  } else if (isAboveMinimum) {
    verdict = `You're above the minimum but below the "upgrade" threshold. You have room to negotiate.`
  } else {
    verdict = `This salary is below the minimum needed to match your current lifestyle. Negotiate up.`
  }

  const visaboardUrl = process.env.NEXT_PUBLIC_VISABOARD_URL ?? '#'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className="bg-white rounded-2xl border-l-4 border-[#1C1B18] border border-[#E4E2DC] p-6 shadow-sm"
      style={{ borderLeftColor: '#1C1B18' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">💰</span>
        <h3 className="font-semibold text-[#1C1B18]">Your Negotiation Target</h3>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center py-2 border-b border-[#E4E2DC]">
          <div>
            <p className="text-sm text-[#6B6960]">To match your current lifestyle in {city.name}</p>
            <p className="text-xs text-[#9B9890]">Minimum acceptable salary</p>
          </div>
          <p className="font-instrument-serif text-xl text-[#1C1B18]">
            {city.currencySymbol}{Math.round(minimumTargetSalary).toLocaleString()}
            <span className="text-sm font-sans text-[#9B9890]">/mo</span>
          </p>
        </div>
        <div className="flex justify-between items-center py-2">
          <div>
            <p className="text-sm text-[#6B6960]">To meaningfully improve your quality of life</p>
            <p className="text-xs text-[#9B9890]">Ideal target salary</p>
          </div>
          <p className="font-instrument-serif text-xl text-[#16A34A]">
            {city.currencySymbol}{Math.round(idealTargetSalary).toLocaleString()}
            <span className="text-sm font-sans text-[#9B9890]">/mo</span>
          </p>
        </div>
      </div>

      <p
        className={`text-sm p-3 rounded-lg mb-4 ${
          isAboveIdeal
            ? 'bg-[#DCFCE7] text-[#16A34A]'
            : isAboveMinimum
            ? 'bg-[#FFFBEB] text-[#D97706]'
            : 'bg-[#FEF2F2] text-[#DC2626]'
        }`}
      >
        {verdict}
      </p>

      <button
        onClick={() => setShowMath(!showMath)}
        className="text-xs text-[#9B9890] hover:text-[#1C1B18] transition-colors flex items-center gap-1 mb-4"
      >
        <svg
          className={`w-3.5 h-3.5 transition-transform ${showMath ? 'rotate-90' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        How is this calculated?
      </button>

      {showMath && (
        <div className="text-xs text-[#6B6960] bg-[#F5F4F0] rounded-lg p-4 mb-4 space-y-1">
          <p>1. Your current net monthly (PPP-adjusted to USD): <span className="font-mono">${Math.round(result.source.netMonthlyIncomePPP).toLocaleString()}</span></p>
          <p>2. Required net in {city.name} (undoing PPP adjustment): <span className="font-mono">{city.currencySymbol}{Math.round(minimumTargetSalary * (result.target.taxCalc.netMonthly / result.target.taxCalc.grossAnnual * 12)).toLocaleString()}</span></p>
          <p>3. Gross salary needed to achieve that net (after {city.name} taxes): <span className="font-mono">{city.currencySymbol}{Math.round(minimumTargetSalary * 12).toLocaleString()}/year</span></p>
          <p className="text-[#9B9890] pt-2">Ideal salary = minimum × 1.25 to account for lifestyle improvement</p>
        </div>
      )}

      <a
        href={visaboardUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm text-[#2563EB] hover:text-[#1D4ED8] transition-colors font-medium"
      >
        Find jobs in {city.name} on VisaBoard →
      </a>
    </motion.div>
  )
}

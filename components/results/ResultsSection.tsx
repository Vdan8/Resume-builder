'use client'

import { ComparisonResult, ComparisonInput } from '@/types'
import { VerdictBanner } from './VerdictBanner'
import { CityCardPair } from './CityCardPair'
import { TaxWaterfallChart } from './TaxWaterfallChart'
import { CostBreakdownChart } from './CostBreakdownChart'
import { SavingsComparison } from './SavingsComparison'
import { SavingsProjection } from './SavingsProjection'
import { LifestyleScoreCard } from './LifestyleScoreCard'
import { NegotiationTarget } from './NegotiationTarget'
import { EcosystemCTAs } from './EcosystemCTAs'
import { ShareButton } from '@/components/ui/ShareButton'

interface ResultsSectionProps {
  result: ComparisonResult
  input: ComparisonInput
}

export function ResultsSection({ result, input }: ResultsSectionProps) {
  return (
    <div className="space-y-6 mt-10">
      {/* Verdict */}
      <VerdictBanner result={result} />

      {/* City cards */}
      <CityCardPair result={result} />

      {/* Tax waterfall */}
      <TaxWaterfallChart result={result} />

      {/* Cost breakdown */}
      <CostBreakdownChart result={result} />

      {/* Savings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SavingsComparison result={result} />
        <SavingsProjection result={result} />
      </div>

      {/* Lifestyle scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <LifestyleScoreCard result={result.source} accentColor="#2563EB" delay={0.55} />
        <LifestyleScoreCard result={result.target} accentColor="#7C3AED" delay={0.6} />
      </div>

      {/* Negotiation target */}
      <NegotiationTarget result={result} />

      {/* Share */}
      <div className="flex items-center gap-3 flex-wrap">
        <p className="text-sm text-[#6B6960]">Share this comparison:</p>
        <ShareButton
          input={input}
          sourceCityName={result.source.city.name}
          targetCityName={result.target.city.name}
        />
      </div>

      {/* Ecosystem CTAs */}
      <EcosystemCTAs targetResult={result.target} />
    </div>
  )
}

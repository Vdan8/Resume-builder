import { ComparisonResult } from '@/types'
import { CityCard } from './CityCard'

interface CityCardPairProps {
  result: ComparisonResult
}

export function CityCardPair({ result }: CityCardPairProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <CityCard result={result.source} accentColor="#2563EB" delay={0.1} />
      <CityCard result={result.target} accentColor="#7C3AED" delay={0.2} />
    </div>
  )
}

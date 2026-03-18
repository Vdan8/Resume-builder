'use client'

import { motion } from 'framer-motion'
import { CityResult } from '@/types'
import { ScoreComponent } from '@/types'

interface ScoreGaugeProps {
  score: number
  size?: number
}

function ScoreGauge({ score, size = 100 }: ScoreGaugeProps) {
  const radius = (size / 2) - 8
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference
  const color = score >= 75 ? '#16A34A' : score >= 50 ? '#D97706' : '#DC2626'

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E4E2DC"
          strokeWidth="8"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-mono text-2xl font-bold" style={{ color }}>
          {score}
        </span>
        <span className="text-xs text-[#9B9890]">/ 100</span>
      </div>
    </div>
  )
}

function ComponentBar({ component }: { component: ScoreComponent }) {
  const color = component.score >= 75 ? '#16A34A' : component.score >= 50 ? '#D97706' : '#DC2626'

  return (
    <div className="py-1.5">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-[#6B6960]">{component.label}</span>
        <span className="text-xs font-mono" style={{ color }}>{component.score}</span>
      </div>
      <div className="h-1.5 bg-[#F5F4F0] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${component.score}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

interface LifestyleScoreCardProps {
  result: CityResult
  accentColor: string
  delay?: number
}

export function LifestyleScoreCard({ result, accentColor, delay = 0 }: LifestyleScoreCardProps) {
  const { city, lifestyleScore } = result

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white rounded-2xl border-2 border-[#E4E2DC] p-6"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">{city.flag}</span>
        <div>
          <h4 className="font-semibold text-[#1C1B18]">{city.name}</h4>
          <p className="text-xs text-[#9B9890]">Lifestyle Quality Score</p>
        </div>
      </div>

      <div className="flex justify-center mb-5">
        <ScoreGauge score={lifestyleScore.total} size={120} />
      </div>

      <div className="space-y-0.5">
        {lifestyleScore.breakdown.map((comp) => (
          <ComponentBar key={comp.label} component={comp} />
        ))}
      </div>

      <div
        className="mt-4 p-3 rounded-lg text-xs text-[#6B6960]"
        style={{ backgroundColor: `${accentColor}08` }}
      >
        {city.publicHealthcare ? '✓ Public healthcare available' : '✗ Private healthcare required'}
        <br />
        Transport quality: <span className="capitalize">{city.publicTransportQuality}</span>
      </div>
    </motion.div>
  )
}

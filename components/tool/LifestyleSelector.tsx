'use client'

import { LifestyleTier } from '@/types'

const OPTIONS: { value: LifestyleTier; label: string; description: string }[] = [
  {
    value: 'frugal',
    label: 'Frugal',
    description: 'Minimal spending, outside-city rent, no gym',
  },
  {
    value: 'comfortable',
    label: 'Comfortable',
    description: 'Mid-range spending, moderate dining',
  },
  {
    value: 'premium',
    label: 'Premium',
    description: 'City-center living, frequent dining out',
  },
]

interface LifestyleSelectorProps {
  value: LifestyleTier
  onChange: (value: LifestyleTier) => void
}

export function LifestyleSelector({ value, onChange }: LifestyleSelectorProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#6B6960] mb-1.5 uppercase tracking-wider">
        Lifestyle
      </label>
      <div className="flex gap-2">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            title={opt.description}
            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium border-2 transition-all ${
              value === opt.value
                ? 'border-[#1C1B18] bg-[#1C1B18] text-white'
                : 'border-[#E4E2DC] text-[#6B6960] hover:border-[#1C1B18] hover:text-[#1C1B18] bg-white'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

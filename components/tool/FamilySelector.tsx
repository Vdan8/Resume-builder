'use client'

import { FamilySize } from '@/types'

const OPTIONS: { value: FamilySize; label: string; emoji: string }[] = [
  { value: 'single', label: 'Single', emoji: '👤' },
  { value: 'couple', label: 'Couple', emoji: '👫' },
  { value: 'family', label: 'Family', emoji: '👨‍👩‍👧' },
]

interface FamilySelectorProps {
  value: FamilySize
  onChange: (value: FamilySize) => void
}

export function FamilySelector({ value, onChange }: FamilySelectorProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#6B6960] mb-1.5 uppercase tracking-wider">
        Household
      </label>
      <div className="flex gap-2">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium border-2 transition-all ${
              value === opt.value
                ? 'border-[#1C1B18] bg-[#1C1B18] text-white'
                : 'border-[#E4E2DC] text-[#6B6960] hover:border-[#1C1B18] hover:text-[#1C1B18] bg-white'
            }`}
          >
            <span className="mr-1">{opt.emoji}</span>
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

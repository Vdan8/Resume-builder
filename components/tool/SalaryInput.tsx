'use client'

import { useState, useEffect } from 'react'

interface SalaryInputProps {
  value: number
  currency: string
  currencySymbol: string
  onValueChange: (value: number) => void
}

export function SalaryInput({
  value,
  currency,
  currencySymbol,
  onValueChange,
}: SalaryInputProps) {
  const [displayValue, setDisplayValue] = useState(
    value > 0 ? value.toLocaleString() : ''
  )

  useEffect(() => {
    if (value > 0) {
      setDisplayValue(value.toLocaleString())
    }
  }, [currency]) // Reset display on currency change but keep value proportional

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/,/g, '').replace(/[^0-9]/g, '')
    if (raw === '') {
      setDisplayValue('')
      onValueChange(0)
      return
    }
    const num = parseInt(raw, 10)
    if (!isNaN(num)) {
      setDisplayValue(num.toLocaleString())
      onValueChange(num)
    }
  }

  return (
    <div>
      <label className="block text-xs font-medium text-[#6B6960] mb-1.5 uppercase tracking-wider">
        Annual Salary
      </label>
      <div className="flex items-stretch bg-white border-2 border-[#E4E2DC] rounded-xl overflow-hidden hover:border-[#1C1B18] focus-within:border-[#1C1B18] transition-colors">
        <div className="flex items-center px-4 bg-[#F5F4F0] border-r border-[#E4E2DC] min-w-[72px]">
          <span className="font-mono text-sm text-[#1C1B18] font-medium">{currencySymbol}</span>
          <span className="text-xs text-[#9B9890] ml-1">{currency}</span>
        </div>
        <input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          placeholder="e.g. 3,500,000"
          className="flex-1 px-4 py-3 text-[#1C1B18] text-sm font-mono outline-none bg-transparent placeholder:text-[#9B9890] placeholder:font-sans"
        />
      </div>
    </div>
  )
}

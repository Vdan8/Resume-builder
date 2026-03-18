'use client'

import { useState } from 'react'
import { ComparisonInput, ComparisonResult, LifestyleTier, FamilySize } from '@/types'
import { CITIES } from '@/lib/data/cities'
import { CitySearch } from './CitySearch'
import { SalaryInput } from './SalaryInput'
import { LifestyleSelector } from './LifestyleSelector'
import { FamilySelector } from './FamilySelector'

const SOURCE_CITIES = CITIES.filter((c) => c.region === 'source' || c.region === 'both')
const TARGET_CITIES = CITIES.filter((c) => c.region === 'target' || c.region === 'both')

interface ComparisonFormProps {
  onResult: (result: ComparisonResult, input: ComparisonInput) => void
  onLoading: (loading: boolean) => void
  initialInput?: Partial<ComparisonInput>
}

export function ComparisonForm({ onResult, onLoading, initialInput }: ComparisonFormProps) {
  const defaultSource = initialInput?.sourceCityId ?? 'bangalore'
  const defaultCity = CITIES.find((c) => c.id === defaultSource)

  const [sourceCityId, setSourceCityId] = useState(defaultSource)
  const [targetCityId, setTargetCityId] = useState(initialInput?.targetCityId ?? '')
  const [salary, setSalary] = useState(initialInput?.grossSalary ?? 0)
  const [lifestyle, setLifestyle] = useState<LifestyleTier>(initialInput?.lifestyle ?? 'comfortable')
  const [familySize, setFamilySize] = useState<FamilySize>(initialInput?.familySize ?? 'single')
  const [error, setError] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const sourceCity = CITIES.find((c) => c.id === sourceCityId)
  const currency = sourceCity?.currency ?? 'USD'
  const currencySymbol = sourceCity?.currencySymbol ?? '$'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!sourceCityId) { setError('Please select your current city.'); return }
    if (!targetCityId) { setError('Please select a target city.'); return }
    if (sourceCityId === targetCityId) { setError('Please select two different cities.'); return }
    if (!salary || salary <= 0) { setError('Please enter your annual salary.'); return }

    const input: ComparisonInput = {
      sourceCityId,
      targetCityId,
      grossSalary: salary,
      currency,
      lifestyle,
      familySize,
    }

    onLoading(true)
    try {
      const res = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })

      if (!res.ok) {
        const data = (await res.json()) as { error: string }
        setError(data.error ?? 'Something went wrong. Please try again.')
        return
      }

      const result = (await res.json()) as ComparisonResult
      onResult(result, input)
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      onLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* City pair */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <CitySearch
          cities={SOURCE_CITIES}
          value={sourceCityId}
          onChange={setSourceCityId}
          placeholder="Current city"
          label="I live in"
          accentColor="#2563EB"
        />
        <div className="relative">
          <CitySearch
            cities={TARGET_CITIES}
            value={targetCityId}
            onChange={setTargetCityId}
            placeholder="Target city"
            label="I want to move to"
            accentColor="#7C3AED"
          />
        </div>
      </div>

      {/* Salary */}
      <SalaryInput
        value={salary}
        currency={currency}
        currencySymbol={currencySymbol}
        onValueChange={setSalary}
      />

      {/* Lifestyle */}
      <LifestyleSelector value={lifestyle} onChange={setLifestyle} />

      {/* Advanced toggle */}
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="flex items-center gap-1.5 text-sm text-[#6B6960] hover:text-[#1C1B18] transition-colors"
      >
        <svg
          className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
        {showAdvanced ? 'Hide' : 'Refine'}: family size
      </button>

      {showAdvanced && (
        <FamilySelector value={familySize} onChange={setFamilySize} />
      )}

      {error && (
        <p className="text-sm text-[#DC2626] bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full py-3.5 bg-[#1C1B18] text-white font-medium rounded-xl hover:bg-[#333] transition-colors text-sm tracking-wide"
      >
        Compare →
      </button>
    </form>
  )
}

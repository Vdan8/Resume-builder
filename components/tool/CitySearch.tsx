'use client'

import { useState, useRef, useEffect } from 'react'
import { City } from '@/types'

interface CitySearchProps {
  cities: City[]
  value: string
  onChange: (cityId: string) => void
  placeholder?: string
  label: string
  accentColor?: string
}

export function CitySearch({
  cities,
  value,
  onChange,
  placeholder = 'Search cities...',
  label,
  accentColor = '#2563EB',
}: CitySearchProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedCity = cities.find((c) => c.id === value)

  const filtered = query
    ? cities.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.country.toLowerCase().includes(query.toLowerCase())
      )
    : cities

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(city: City) {
    onChange(city.id)
    setOpen(false)
    setQuery('')
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-xs font-medium text-[#6B6960] mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white border-2 border-[#E4E2DC] rounded-xl text-left hover:border-[#1C1B18] transition-colors focus:outline-none focus:border-[#1C1B18]"
        style={selectedCity ? { borderColor: accentColor } : {}}
      >
        {selectedCity ? (
          <span className="flex items-center gap-2.5">
            <span className="text-xl leading-none">{selectedCity.flag}</span>
            <span className="font-medium text-[#1C1B18]">{selectedCity.name}</span>
            <span className="text-sm text-[#9B9890]">{selectedCity.country}</span>
          </span>
        ) : (
          <span className="text-[#9B9890]">{placeholder}</span>
        )}
        <svg
          className={`w-4 h-4 text-[#9B9890] transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1.5 bg-white border border-[#E4E2DC] rounded-xl shadow-lg overflow-hidden">
          <div className="p-2 border-b border-[#E4E2DC]">
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to search..."
              className="w-full px-3 py-2 text-sm bg-[#F5F4F0] rounded-lg outline-none text-[#1C1B18] placeholder:text-[#9B9890]"
            />
          </div>
          <div className="max-h-64 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-sm text-[#9B9890]">No cities found</div>
            ) : (
              filtered.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handleSelect(city)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F4F0] text-left transition-colors ${
                    city.id === value ? 'bg-[#F5F4F0]' : ''
                  }`}
                >
                  <span className="text-lg leading-none">{city.flag}</span>
                  <div>
                    <div className="font-medium text-[#1C1B18] text-sm">{city.name}</div>
                    <div className="text-xs text-[#9B9890]">{city.country}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

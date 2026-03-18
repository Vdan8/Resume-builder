'use client'

import { COUNTRY_CONFIG } from '@/lib/country-config'
import { CountryCode } from '@/types/resume'
import { useResumeStore } from '@/lib/resume-store'

interface CountrySelectorProps {
  isPro: boolean
}

const FREE_COUNTRIES: CountryCode[] = ['US']

export default function CountrySelector({ isPro }: CountrySelectorProps) {
  const { resume, updateMeta, updatePersonal } = useResumeStore()
  const currentCountry = resume.meta.country

  function handleChange(country: CountryCode) {
    if (!isPro && !FREE_COUNTRIES.includes(country)) return
    const config = COUNTRY_CONFIG[country]
    updateMeta('country', country)
    updateMeta('template', config.recommendedTemplate)
  }

  return (
    <div className="flex items-center gap-1">
      {(Object.keys(COUNTRY_CONFIG) as CountryCode[]).map((code) => {
        const config = COUNTRY_CONFIG[code]
        const locked = !isPro && !FREE_COUNTRIES.includes(code)
        const active = currentCountry === code

        return (
          <button
            key={code}
            type="button"
            onClick={() => handleChange(code)}
            title={config.label + (locked ? ' — Pro only' : '')}
            className={`
              flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-all duration-150
              ${active ? 'bg-[#1C1B18] text-white' : 'text-[#6B6960] hover:bg-[#F5F4F0]'}
              ${locked ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <span>{config.flag}</span>
            <span className="hidden sm:inline">{code}</span>
          </button>
        )
      })}
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { CityResult } from '@/types'

interface EcosystemCTAsProps {
  targetResult: CityResult
}

export function EcosystemCTAs({ targetResult }: EcosystemCTAsProps) {
  const city = targetResult.city
  const visaboardUrl = process.env.NEXT_PUBLIC_VISABOARD_URL ?? '#'
  const resumeboardUrl = process.env.NEXT_PUBLIC_RESUMEBOARD_URL ?? '#'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.4 }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <a
        href={resumeboardUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col gap-3 p-5 bg-white border border-[#E4E2DC] rounded-2xl hover:border-[#1C1B18] hover:shadow-sm transition-all"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">📋</span>
          <div>
            <p className="font-medium text-[#1C1B18] text-sm group-hover:underline">
              Build a {city.country}-format resume
            </p>
            <p className="text-xs text-[#9B9890]">ResumeBoard</p>
          </div>
        </div>
        <p className="text-xs text-[#6B6960]">
          Tailor your resume for the {city.name} job market with AI-powered formatting and local best practices.
        </p>
        <span className="text-xs font-medium text-[#1C1B18]">
          Get started →
        </span>
      </a>

      <a
        href={visaboardUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col gap-3 p-5 bg-white border border-[#E4E2DC] rounded-2xl hover:border-[#1C1B18] hover:shadow-sm transition-all"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔍</span>
          <div>
            <p className="font-medium text-[#1C1B18] text-sm group-hover:underline">
              Find {city.name} jobs that sponsor visas
            </p>
            <p className="text-xs text-[#9B9890]">VisaBoard</p>
          </div>
        </div>
        <p className="text-xs text-[#6B6960]">
          Browse verified roles in {city.name} that include visa sponsorship for international candidates.
        </p>
        <span className="text-xs font-medium text-[#1C1B18]">
          Browse jobs →
        </span>
      </a>
    </motion.div>
  )
}

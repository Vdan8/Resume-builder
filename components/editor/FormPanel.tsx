'use client'

import { useResumeStore } from '@/lib/resume-store'
import { COUNTRY_CONFIG } from '@/lib/country-config'
import PersonalSection from './sections/PersonalSection'
import ExperienceSection from './sections/ExperienceSection'
import EducationSection from './sections/EducationSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import CertificationsSection from './sections/CertificationsSection'
import RefereesSection from './sections/RefereesSection'
import { Info } from 'lucide-react'

interface FormPanelProps {
  isPro: boolean
  onUpgradeClick: () => void
}

export default function FormPanel({ isPro, onUpgradeClick }: FormPanelProps) {
  const { resume } = useResumeStore()
  const config = COUNTRY_CONFIG[resume.meta.country]

  return (
    <div className="flex-1 overflow-y-auto p-4 pb-16">
      {/* Country Tips Banner */}
      <div className="mb-4 bg-[#FAFAF8] border border-[#E4E2DC] rounded-xl p-4">
        <div className="flex items-start gap-2.5">
          <div className="text-lg mt-0.5">{config.flag}</div>
          <div>
            <div className="text-[11px] font-semibold text-[#1C1B18] mb-1">{config.label} Resume Tips</div>
            <ul className="space-y-1">
              {config.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[11px] text-[#6B6960]">
                  <span className="mt-0.5 text-[#9B9890]">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <PersonalSection isPro={isPro} onUpgradeClick={onUpgradeClick} />
      <ExperienceSection isPro={isPro} onUpgradeClick={onUpgradeClick} />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificationsSection />
      {config.showReferees && <RefereesSection />}
    </div>
  )
}

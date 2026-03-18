'use client'

import { useResumeStore } from '@/lib/resume-store'
import { COUNTRY_CONFIG } from '@/lib/country-config'
import SectionCard from '@/components/ui/SectionCard'
import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { generateSummary } from '@/lib/ai-assist'

interface PersonalSectionProps {
  isPro: boolean
  onUpgradeClick: () => void
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  textarea = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
  textarea?: boolean
}) {
  const base = 'w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150'
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">
        {label}
      </label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          placeholder={placeholder}
          className={`${base} resize-none leading-relaxed`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      )}
    </div>
  )
}

export default function PersonalSection({ isPro, onUpgradeClick }: PersonalSectionProps) {
  const { resume, updatePersonal } = useResumeStore()
  const { personal, meta } = resume
  const config = COUNTRY_CONFIG[meta.country]
  const [aiLoading, setAiLoading] = useState(false)

  async function handleGenerateSummary() {
    if (!isPro) { onUpgradeClick(); return }
    setAiLoading(true)
    try {
      const latestExp = resume.experience[0]
      const yearsExp = resume.experience.reduce((acc, exp) => {
        const start = exp.startDate ? new Date(exp.startDate).getFullYear() : 0
        const end = exp.current ? new Date().getFullYear() : (exp.endDate ? new Date(exp.endDate).getFullYear() : start)
        return acc + (end - start)
      }, 0)
      const result = await generateSummary({
        country: meta.country,
        latestRole: latestExp?.role || '',
        latestCompany: latestExp?.company || '',
        yearsExp,
        topSkills: resume.skills.technical.slice(0, 5),
        careerSummary: resume.experience.map((e) => `${e.role} at ${e.company}`).join(', '),
      })
      updatePersonal('summary', result)
    } catch {
      alert('AI unavailable, try again')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <SectionCard title="Personal Info">
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        <Field label="First Name" value={personal.firstName} onChange={(v) => updatePersonal('firstName', v)} placeholder="Alex" />
        <Field label="Last Name" value={personal.lastName} onChange={(v) => updatePersonal('lastName', v)} placeholder="Morgan" />
      </div>
      <div className="mt-4">
        <Field label="Job Title" value={personal.title} onChange={(v) => updatePersonal('title', v)} placeholder="Senior Software Engineer" />
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 mt-4">
        <Field label="Email" value={personal.email} onChange={(v) => updatePersonal('email', v)} type="email" placeholder="alex@email.com" />
        <Field label="Phone" value={personal.phone} onChange={(v) => updatePersonal('phone', v)} placeholder="+1 555 000 1234" />
        <Field label="Location" value={personal.location} onChange={(v) => updatePersonal('location', v)} placeholder="San Francisco, CA" />
        <Field label="LinkedIn" value={personal.linkedin} onChange={(v) => updatePersonal('linkedin', v)} placeholder="linkedin.com/in/alexmorgan" />
        <Field label="GitHub" value={personal.github} onChange={(v) => updatePersonal('github', v)} placeholder="github.com/alexmorgan" />
        <Field label="Website" value={personal.website} onChange={(v) => updatePersonal('website', v)} placeholder="alexmorgan.dev" />
      </div>

      {config.showPhoto && (
        <div className="mt-4">
          <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">
            Photo URL (EU)
          </label>
          <input
            type="url"
            value={personal.photo || ''}
            onChange={(e) => updatePersonal('photo', e.target.value)}
            placeholder="https://..."
            className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150"
          />
        </div>
      )}

      <div className="mt-4">
        <div className="flex items-center justify-between mb-1">
          <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium">
            {config.summaryLabel}
          </label>
          <button
            type="button"
            onClick={handleGenerateSummary}
            disabled={aiLoading}
            className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded transition-all duration-150 ${isPro ? 'text-[#B07D2A] hover:bg-[#FEF9E7]' : 'text-[#9B9890] hover:bg-[#F5F4F0]'}`}
            title={isPro ? 'Generate with AI' : 'Upgrade to Pro for AI'}
          >
            <Sparkles size={11} />
            {aiLoading ? 'Writing...' : 'AI Generate'}
            {!isPro && <span className="text-[#B07D2A] text-[9px] ml-0.5">✦</span>}
          </button>
        </div>
        <textarea
          value={personal.summary}
          onChange={(e) => updatePersonal('summary', e.target.value)}
          rows={4}
          placeholder="Results-driven software engineer with 8+ years of experience..."
          className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150 resize-none leading-relaxed"
        />
      </div>
    </SectionCard>
  )
}

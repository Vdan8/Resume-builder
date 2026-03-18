'use client'

import { TemplateId } from '@/types/resume'
import { useResumeStore } from '@/lib/resume-store'

interface TemplateSelectorProps {
  isPro: boolean
}

const TEMPLATES: { id: TemplateId; label: string; pro?: boolean }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal', pro: true },
  { id: 'executive', label: 'Executive', pro: true },
  { id: 'ats-pure', label: 'ATS Pure', pro: true },
]

export default function TemplateSelector({ isPro }: TemplateSelectorProps) {
  const { resume, updateMeta } = useResumeStore()
  const current = resume.meta.template

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {TEMPLATES.map((t) => {
        const locked = t.pro && !isPro
        const active = current === t.id

        return (
          <button
            key={t.id}
            type="button"
            onClick={() => !locked && updateMeta('template', t.id)}
            title={locked ? `${t.label} — Pro only` : t.label}
            className={`
              flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-all duration-150
              ${active ? 'bg-[#1C1B18] text-white' : 'text-[#6B6960] hover:bg-[#F5F4F0] border border-[#E4E2DC]'}
              ${locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {t.label}
            {locked && <span className="text-[9px] text-[#B07D2A]">✦</span>}
          </button>
        )
      })}
    </div>
  )
}

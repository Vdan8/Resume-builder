'use client'

import { useResumeStore } from '@/lib/resume-store'
import SectionCard from '@/components/ui/SectionCard'
import TagInput from '@/components/ui/TagInput'
import { LanguageItem } from '@/types/resume'
import { X, Plus } from 'lucide-react'

const LEVELS: LanguageItem['level'][] = ['Native', 'Fluent', 'Professional', 'Conversational', 'Basic']

export default function SkillsSection() {
  const { resume, updateSkills } = useResumeStore()
  const { skills } = resume

  function addLanguage() {
    updateSkills('languages', [...skills.languages, { language: '', level: 'Conversational' }])
  }

  function updateLanguage(index: number, field: keyof LanguageItem, value: string) {
    const updated = skills.languages.map((l, i) =>
      i === index ? { ...l, [field]: value } : l
    )
    updateSkills('languages', updated)
  }

  function removeLanguage(index: number) {
    updateSkills('languages', skills.languages.filter((_, i) => i !== index))
  }

  return (
    <SectionCard title="Skills">
      <div className="space-y-5">
        <TagInput
          label="Technical Skills"
          tags={skills.technical}
          onChange={(tags) => updateSkills('technical', tags)}
          placeholder="TypeScript, React, Python..."
        />
        <TagInput
          label="Tools & Platforms"
          tags={skills.tools}
          onChange={(tags) => updateSkills('tools', tags)}
          placeholder="AWS, Docker, GitHub Actions..."
        />
        <TagInput
          label="Soft Skills"
          tags={skills.soft}
          onChange={(tags) => updateSkills('soft', tags)}
          placeholder="Leadership, Communication..."
        />

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium">Languages</label>
            <button
              type="button"
              onClick={addLanguage}
              className="flex items-center gap-1 text-[11px] text-[#6B6960] hover:text-[#1C1B18] px-2 py-1 rounded hover:bg-[#F5F4F0] transition-all"
            >
              <Plus size={12} /> Add
            </button>
          </div>
          {skills.languages.map((lang, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
              <input
                type="text"
                value={lang.language}
                onChange={(e) => updateLanguage(i, 'language', e.target.value)}
                placeholder="English"
                className="flex-1 text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150"
              />
              <select
                value={lang.level}
                onChange={(e) => updateLanguage(i, 'level', e.target.value)}
                className="text-[11px] text-[#6B6960] bg-transparent border border-[#E4E2DC] rounded px-2 py-1 outline-none focus:border-[#1C1B18] transition-all"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => removeLanguage(i)}
                className="text-[#9B9890] hover:text-[#DC2626] transition-colors"
              >
                <X size={13} />
              </button>
            </div>
          ))}
          {skills.languages.length === 0 && (
            <button
              type="button"
              onClick={addLanguage}
              className="w-full py-4 border border-dashed border-[#E4E2DC] rounded-lg text-[12px] text-[#9B9890] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-all flex items-center justify-center gap-2"
            >
              <Plus size={14} /> Add language
            </button>
          )}
        </div>
      </div>
    </SectionCard>
  )
}

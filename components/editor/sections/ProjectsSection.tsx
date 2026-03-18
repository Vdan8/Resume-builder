'use client'

import { useResumeStore } from '@/lib/resume-store'
import SectionCard from '@/components/ui/SectionCard'
import TagInput from '@/components/ui/TagInput'
import { Plus, Trash2 } from 'lucide-react'

export default function ProjectsSection() {
  const { resume, addProject, updateProject, removeProject } = useResumeStore()
  const { projects } = resume

  return (
    <SectionCard title="Projects" action={
      <button type="button" onClick={addProject} className="flex items-center gap-1 text-[11px] text-[#6B6960] hover:text-[#1C1B18] px-2 py-1 rounded hover:bg-[#F5F4F0] transition-all">
        <Plus size={13} /> Add
      </button>
    }>
      {projects.map((p) => (
        <div key={p.id} className="border border-[#E4E2DC] rounded-lg p-4 mb-3 bg-white">
          <div className="flex justify-end mb-2">
            <button type="button" onClick={() => removeProject(p.id)} className="text-[#9B9890] hover:text-[#DC2626] transition-colors p-1">
              <Trash2 size={13} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-3">
            {[
              { label: 'Project Name', field: 'name', placeholder: 'OpenMetrics' },
              { label: 'URL', field: 'url', placeholder: 'github.com/you/project' },
            ].map(({ label, field, placeholder }) => (
              <div key={field}>
                <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">{label}</label>
                <input type="text" value={(p as unknown as Record<string, string>)[field]} onChange={(e) => updateProject(p.id, field as 'name' | 'url', e.target.value)} placeholder={placeholder}
                  className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150" />
              </div>
            ))}
          </div>
          <div className="mt-3">
            <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">Description</label>
            <textarea value={p.description} onChange={(e) => updateProject(p.id, 'description', e.target.value)} rows={2} placeholder="Open-source observability platform..."
              className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150 resize-none" />
          </div>
          <div className="mt-3">
            <TagInput label="Technologies" tags={p.tech} onChange={(tags) => updateProject(p.id, 'tech', tags)} placeholder="React, Go, Docker..." />
          </div>
        </div>
      ))}
      {projects.length === 0 && (
        <button type="button" onClick={addProject} className="w-full py-6 border border-dashed border-[#E4E2DC] rounded-lg text-[12px] text-[#9B9890] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-all flex items-center justify-center gap-2">
          <Plus size={14} /> Add project
        </button>
      )}
    </SectionCard>
  )
}

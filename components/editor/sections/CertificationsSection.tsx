'use client'

import { useResumeStore } from '@/lib/resume-store'
import SectionCard from '@/components/ui/SectionCard'
import { Plus, Trash2 } from 'lucide-react'

export default function CertificationsSection() {
  const { resume, addCertification, updateCertification, removeCertification } = useResumeStore()
  const { certifications } = resume

  return (
    <SectionCard title="Certifications" action={
      <button type="button" onClick={addCertification} className="flex items-center gap-1 text-[11px] text-[#6B6960] hover:text-[#1C1B18] px-2 py-1 rounded hover:bg-[#F5F4F0] transition-all">
        <Plus size={13} /> Add
      </button>
    }>
      {certifications.map((c) => (
        <div key={c.id} className="border border-[#E4E2DC] rounded-lg p-4 mb-3 bg-white">
          <div className="flex justify-end mb-2">
            <button type="button" onClick={() => removeCertification(c.id)} className="text-[#9B9890] hover:text-[#DC2626] transition-colors p-1">
              <Trash2 size={13} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-3">
            {[
              { label: 'Certification Name', field: 'name', placeholder: 'AWS Solutions Architect', col: 2 },
              { label: 'Issuing Organization', field: 'issuer', placeholder: 'Amazon Web Services' },
              { label: 'Date Issued', field: 'date', placeholder: '', type: 'month' },
              { label: 'Credential URL', field: 'url', placeholder: 'https://...', col: 2 },
            ].map(({ label, field, placeholder, col, type }) => (
              <div key={field} className={col === 2 ? 'col-span-2' : ''}>
                <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">{label}</label>
                <input type={type || 'text'} value={(c as unknown as Record<string, string>)[field]} onChange={(e) => updateCertification(c.id, field as 'name' | 'issuer' | 'date' | 'url', e.target.value)} placeholder={placeholder}
                  className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150" />
              </div>
            ))}
          </div>
        </div>
      ))}
      {certifications.length === 0 && (
        <button type="button" onClick={addCertification} className="w-full py-6 border border-dashed border-[#E4E2DC] rounded-lg text-[12px] text-[#9B9890] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-all flex items-center justify-center gap-2">
          <Plus size={14} /> Add certification
        </button>
      )}
    </SectionCard>
  )
}

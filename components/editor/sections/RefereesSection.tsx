'use client'

import { useResumeStore } from '@/lib/resume-store'
import SectionCard from '@/components/ui/SectionCard'
import { Plus, Trash2 } from 'lucide-react'

export default function RefereesSection() {
  const { resume, addReferee, updateReferee, removeReferee } = useResumeStore()
  const { referees } = resume

  return (
    <SectionCard title="Referees">
      {referees.map((r) => (
        <div key={r.id} className="border border-[#E4E2DC] rounded-lg p-4 mb-3 bg-white">
          <div className="flex justify-end mb-2">
            <button type="button" onClick={() => removeReferee(r.id)} className="text-[#9B9890] hover:text-[#DC2626] transition-colors p-1">
              <Trash2 size={13} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-3">
            {[
              { label: 'Full Name', field: 'name', placeholder: 'Jane Smith' },
              { label: 'Job Title', field: 'title', placeholder: 'Engineering Manager' },
              { label: 'Company', field: 'company', placeholder: 'Stripe' },
              { label: 'Email', field: 'email', placeholder: 'jane@stripe.com' },
              { label: 'Phone', field: 'phone', placeholder: '+61 400 000 000' },
            ].map(({ label, field, placeholder }) => (
              <div key={field}>
                <label className="block text-[11px] uppercase tracking-[0.1em] text-[#9B9890] font-medium mb-1">{label}</label>
                <input type="text" value={(r as unknown as Record<string, string>)[field]} onChange={(e) => updateReferee(r.id, field as 'name' | 'title' | 'company' | 'email' | 'phone', e.target.value)} placeholder={placeholder}
                  className="w-full text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] bg-transparent outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 transition-all duration-150" />
              </div>
            ))}
          </div>
        </div>
      ))}
      {referees.length === 0 && (
        <button type="button" onClick={addReferee} className="w-full py-6 border border-dashed border-[#E4E2DC] rounded-lg text-[12px] text-[#9B9890] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-all flex items-center justify-center gap-2">
          <Plus size={14} /> Add referee
        </button>
      )}
      {referees.length > 0 && (
        <button type="button" onClick={addReferee} className="mt-2 flex items-center gap-1 text-[11px] text-[#9B9890] hover:text-[#1C1B18] transition-colors">
          <Plus size={12} /> Add referee
        </button>
      )}
    </SectionCard>
  )
}

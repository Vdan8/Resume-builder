'use client'

import { useState } from 'react'
import { Download, ChevronDown, FileText, File, AlignLeft } from 'lucide-react'
import { useResumeStore } from '@/lib/resume-store'
import { generateATSText } from '@/lib/ats-export'

interface ExportMenuProps {
  isPro: boolean
}

export default function ExportMenu({ isPro }: ExportMenuProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState<string | null>(null)
  const { resume } = useResumeStore()

  async function exportPDF() {
    setLoading('pdf')
    try {
      const res = await fetch('/api/export/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume }),
      })
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${resume.meta.title || 'resume'}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      alert('PDF export failed. Please try again.')
    } finally {
      setLoading(null)
      setOpen(false)
    }
  }

  async function exportDOCX() {
    if (!isPro) return
    setLoading('docx')
    try {
      const res = await fetch('/api/export/docx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume }),
      })
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${resume.meta.title || 'resume'}.docx`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      alert('DOCX export failed. Please try again.')
    } finally {
      setLoading(null)
      setOpen(false)
    }
  }

  function exportTXT() {
    if (!isPro) return
    const text = generateATSText(resume)
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${resume.meta.title || 'resume'}.txt`
    a.click()
    URL.revokeObjectURL(url)
    setOpen(false)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1C1B18] text-white text-[12px] font-medium rounded-md hover:bg-[#2F2F2F] transition-colors duration-150"
      >
        <Download size={13} />
        Export
        <ChevronDown size={12} className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#E4E2DC] rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.06)] z-20 overflow-hidden">
            <button
              type="button"
              onClick={exportPDF}
              disabled={loading === 'pdf'}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[12px] text-[#1C1B18] hover:bg-[#F5F4F0] transition-colors duration-150"
            >
              <File size={14} className="text-[#6B6960]" />
              {loading === 'pdf' ? 'Generating...' : 'PDF'}
              {!isPro && <span className="ml-auto text-[9px] text-[#9B9890]">Free (watermark)</span>}
            </button>

            <button
              type="button"
              onClick={exportDOCX}
              disabled={!isPro || loading === 'docx'}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[12px] transition-colors duration-150 ${isPro ? 'text-[#1C1B18] hover:bg-[#F5F4F0]' : 'text-[#9B9890] cursor-not-allowed'}`}
            >
              <FileText size={14} className="text-[#6B6960]" />
              {loading === 'docx' ? 'Generating...' : 'Word (.docx)'}
              {!isPro && <span className="ml-auto text-[9px] text-[#B07D2A]">Pro</span>}
            </button>

            <button
              type="button"
              onClick={exportTXT}
              disabled={!isPro}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[12px] transition-colors duration-150 ${isPro ? 'text-[#1C1B18] hover:bg-[#F5F4F0]' : 'text-[#9B9890] cursor-not-allowed'}`}
            >
              <AlignLeft size={14} className="text-[#6B6960]" />
              ATS Plain Text
              {!isPro && <span className="ml-auto text-[9px] text-[#B07D2A]">Pro</span>}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

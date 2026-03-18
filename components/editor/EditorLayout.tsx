'use client'

import { useEffect, useRef, useState } from 'react'
import { useDebouncedCallback } from 'use-debounce'
import { useResumeStore } from '@/lib/resume-store'
import { ResumeData } from '@/types/resume'
import FormPanel from './FormPanel'
import PreviewPanel from './PreviewPanel'
import EditorTopBar from './EditorTopBar'
import TemplateSelector from '@/components/ui/TemplateSelector'
import CountrySelector from '@/components/ui/CountrySelector'
import PageCounter from '@/components/ui/PageCounter'
import ExportMenu from '@/components/ui/ExportMenu'
import { Eye, EyeOff } from 'lucide-react'

interface EditorLayoutProps {
  initialResume: ResumeData
  isPro: boolean
  resumeId: string
}

export default function EditorLayout({ initialResume, isPro, resumeId }: EditorLayoutProps) {
  const { setResume, setIsSaving, setLastSaved, resume } = useResumeStore()
  const previewRef = useRef<HTMLDivElement>(null)
  const [mobileShowPreview, setMobileShowPreview] = useState(false)

  useEffect(() => {
    setResume(initialResume)
  }, [initialResume, setResume])

  const debouncedSave = useDebouncedCallback(async (resumeData: ResumeData) => {
    setIsSaving(true)
    try {
      await fetch(`/api/resume/${resumeData.meta.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resumeData),
      })
      setLastSaved(new Date())
    } catch {
      // Silently fail — will retry on next change
    } finally {
      setIsSaving(false)
    }
  }, 2000)

  useEffect(() => {
    const unsub = useResumeStore.subscribe(
      (state) => state.resume,
      (resumeData) => {
        useResumeStore.setState({ isDirty: true })
        debouncedSave(resumeData)
      }
    )
    return unsub
  }, [debouncedSave])

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F4F0]">
      {/* Left: Form Panel */}
      <div className={`
        w-[420px] flex-shrink-0 flex flex-col border-r border-[#E4E2DC] bg-white overflow-hidden
        md:flex ${mobileShowPreview ? 'hidden' : 'flex'} md:w-[420px] w-full
      `}>
        <EditorTopBar isPro={isPro} resumeId={resumeId} />
        <FormPanel isPro={isPro} onUpgradeClick={() => window.location.href = '/upgrade'} />
      </div>

      {/* Right: Preview Panel */}
      <div className={`
        flex-1 overflow-auto bg-[#F5F4F0] flex flex-col
        ${mobileShowPreview ? 'flex' : 'hidden md:flex'}
      `}>
        <div className="flex items-center gap-3 px-6 py-3 flex-wrap border-b border-[#E4E2DC] bg-[#F5F4F0] sticky top-0 z-10">
          <TemplateSelector isPro={isPro} />
          <div className="flex-1" />
          <CountrySelector isPro={isPro} />
          <PageCounter country={resume.meta.country} previewRef={previewRef} />
          <ExportMenu isPro={isPro} />
        </div>

        <div className="flex-1 overflow-auto py-8 px-6">
          <PreviewPanel isPro={isPro} previewRef={previewRef} />
        </div>
      </div>

      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setMobileShowPreview(!mobileShowPreview)}
        className="md:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#1C1B18] text-white rounded-full shadow-lg flex items-center justify-center"
      >
        {mobileShowPreview ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}

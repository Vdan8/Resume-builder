'use client'

import { useRef } from 'react'
import { useResumeStore } from '@/lib/resume-store'
import ClassicTemplate from '@/components/templates/ClassicTemplate'
import ModernTemplate from '@/components/templates/ModernTemplate'
import MinimalTemplate from '@/components/templates/MinimalTemplate'
import ExecutiveTemplate from '@/components/templates/ExecutiveTemplate'
import ATSPureTemplate from '@/components/templates/ATSPureTemplate'
import { ResumeData, TemplateId } from '@/types/resume'
import { Info } from 'lucide-react'

interface PreviewPanelProps {
  isPro: boolean
  previewRef?: React.RefObject<HTMLDivElement | null>
}

type TemplateComponent = React.ComponentType<{ data: ResumeData; watermark?: boolean; forExport?: boolean }>

const TEMPLATE_MAP: Record<TemplateId, TemplateComponent> = {
  classic: ClassicTemplate as TemplateComponent,
  modern: ModernTemplate as TemplateComponent,
  minimal: MinimalTemplate as TemplateComponent,
  executive: ExecutiveTemplate as TemplateComponent,
  'ats-pure': ATSPureTemplate as TemplateComponent,
}

export default function PreviewPanel({ isPro, previewRef }: PreviewPanelProps) {
  const innerRef = useRef<HTMLDivElement>(null)
  const ref = previewRef || innerRef
  const { resume, previewScale } = useResumeStore()

  const Template = TEMPLATE_MAP[resume.meta.template]
  const showWatermark = !isPro
  const isATS = resume.meta.template === 'ats-pure'

  return (
    <div className="flex flex-col items-center">
      {isATS && (
        <div className="mb-4 flex items-center gap-2 px-3 py-2 bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg text-[11px] text-[#6B6960] max-w-[794px] w-full" style={{ width: `${794 * previewScale}px` }}>
          <Info size={13} className="text-[#9B9890] flex-shrink-0" />
          ATS Pure is intentionally unstyled. Applicant Tracking Systems (ATS) parse plain text — removing all formatting maximizes compatibility.
        </div>
      )}
      <div
        style={{
          transform: `scale(${previewScale})`,
          transformOrigin: 'top center',
          marginBottom: `${-(1123 * (1 - previewScale))}px`,
        }}
      >
        <div ref={ref} className="shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
          <Template data={resume} watermark={showWatermark} forExport={false} />
        </div>
      </div>
    </div>
  )
}

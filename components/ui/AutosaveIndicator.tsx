'use client'

import { useResumeStore } from '@/lib/resume-store'
import { Check, Loader2, Circle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function AutosaveIndicator() {
  const { isSaving, isDirty, lastSaved } = useResumeStore()

  if (isSaving) {
    return (
      <span className="flex items-center gap-1.5 text-[11px] text-[#9B9890]">
        <Loader2 size={12} className="animate-spin" />
        Saving...
      </span>
    )
  }

  if (isDirty) {
    return (
      <span className="flex items-center gap-1.5 text-[11px] text-[#9B9890]">
        <Circle size={8} className="fill-[#9B9890] text-[#9B9890]" />
        Unsaved changes
      </span>
    )
  }

  if (lastSaved) {
    return (
      <span className="flex items-center gap-1.5 text-[11px] text-[#16A34A]">
        <Check size={12} />
        Saved {formatDistanceToNow(lastSaved, { addSuffix: true })}
      </span>
    )
  }

  return null
}

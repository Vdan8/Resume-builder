'use client'

import { useState, useRef, useEffect } from 'react'
import { useResumeStore } from '@/lib/resume-store'
import AutosaveIndicator from '@/components/ui/AutosaveIndicator'
import Link from 'next/link'
import { Share2, Zap } from 'lucide-react'

interface EditorTopBarProps {
  isPro: boolean
  resumeId: string
}

export default function EditorTopBar({ isPro, resumeId }: EditorTopBarProps) {
  const { resume, updateMeta } = useResumeStore()
  const [editing, setEditing] = useState(false)
  const [titleValue, setTitleValue] = useState(resume.meta.title)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setTitleValue(resume.meta.title)
  }, [resume.meta.title])

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  function handleBlur() {
    setEditing(false)
    const trimmed = titleValue.trim() || 'My Resume'
    setTitleValue(trimmed)
    updateMeta('title', trimmed)
  }

  async function handleShare() {
    if (!isPro) return
    const url = `${window.location.origin}/r/${resume.meta.slug}`
    await navigator.clipboard.writeText(url)
    alert('Link copied to clipboard!')
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E4E2DC] bg-white flex-shrink-0">
      {/* Logo */}
      <Link href="/" className="text-[14px] font-bold text-[#1C1B18] flex-shrink-0" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>
        ResumeBoard
      </Link>

      <div className="w-px h-4 bg-[#E4E2DC]" />

      {/* Editable title */}
      {editing ? (
        <input
          ref={inputRef}
          type="text"
          value={titleValue}
          onChange={(e) => setTitleValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={(e) => { if (e.key === 'Enter') handleBlur() }}
          className="text-[13px] font-medium text-[#1C1B18] bg-transparent outline-none border-b border-[#1C1B18] px-0 py-0.5 min-w-[120px] max-w-[200px]"
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="text-[13px] font-medium text-[#1C1B18] hover:text-[#6B6960] transition-colors truncate max-w-[200px]"
          title="Click to rename"
        >
          {resume.meta.title}
        </button>
      )}

      <AutosaveIndicator />

      <div className="flex-1" />

      {/* Share */}
      <button
        type="button"
        onClick={handleShare}
        title={isPro ? 'Share resume' : 'Upgrade to Pro to share'}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-150 ${
          isPro
            ? 'text-[#1C1B18] border border-[#E4E2DC] hover:border-[#1C1B18]'
            : 'text-[#9B9890] border border-[#E4E2DC] cursor-not-allowed opacity-60'
        }`}
      >
        <Share2 size={13} />
        Share
        {!isPro && <span className="text-[9px] text-[#B07D2A]">✦</span>}
      </button>

      {!isPro && (
        <Link
          href="/upgrade"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#B07D2A] text-white text-[12px] font-medium rounded-md hover:bg-[#8F6320] transition-colors duration-150"
        >
          <Zap size={12} />
          Upgrade
        </Link>
      )}
    </div>
  )
}

'use client'

import { useRef, useEffect, useState } from 'react'
import { X, Sparkles, GripVertical } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface BulletInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  onRemove: () => void
  onAIRewrite?: () => Promise<void>
  isPro?: boolean
  onUpgradeClick?: () => void
}

export default function BulletInput({
  id,
  value,
  onChange,
  onRemove,
  onAIRewrite,
  isPro = false,
  onUpgradeClick,
}: BulletInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  async function handleAI() {
    if (!isPro) {
      onUpgradeClick?.()
      return
    }
    if (!onAIRewrite) return
    setIsLoading(true)
    try {
      await onAIRewrite()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-start gap-1.5 group"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="mt-2 text-[#D4D2CC] hover:text-[#9B9890] cursor-grab active:cursor-grabbing flex-shrink-0"
      >
        <GripVertical size={14} />
      </button>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={1}
        className="flex-1 resize-none text-[12px] text-[#1C1B18] placeholder:text-[#9B9890] outline-none border-b border-[#E4E2DC] focus:border-[#1C1B18] py-1.5 bg-transparent leading-relaxed transition-all duration-150"
        placeholder="Describe an achievement..."
      />
      <div className="flex items-center gap-0.5 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        {onAIRewrite && (
          <button
            type="button"
            onClick={handleAI}
            disabled={isLoading}
            title={isPro ? 'AI Rewrite' : 'Upgrade to Pro for AI Rewrite'}
            className="p-1 rounded text-[#9B9890] hover:text-[#B07D2A] hover:bg-[#F5F4F0] transition-all duration-150 disabled:opacity-50"
          >
            <Sparkles size={13} />
          </button>
        )}
        <button
          type="button"
          onClick={onRemove}
          className="p-1 rounded text-[#9B9890] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-all duration-150"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  )
}

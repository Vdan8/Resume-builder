'use client'

import { useState, ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface SectionCardProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  action?: ReactNode
}

export default function SectionCard({ title, children, defaultOpen = true, action }: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="bg-white border border-[#E4E2DC] rounded-xl mb-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left group"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1C1B18]">{title}</span>
        <div className="flex items-center gap-2">
          {action && <div onClick={(e) => e.stopPropagation()}>{action}</div>}
          <ChevronDown
            size={15}
            className={`text-[#9B9890] transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </button>
      {open && (
        <div className="px-6 pb-5">
          {children}
        </div>
      )}
    </div>
  )
}

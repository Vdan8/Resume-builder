'use client'

import { ReactNode } from 'react'
import { Lock } from 'lucide-react'
import Link from 'next/link'

interface ProGateProps {
  children: ReactNode
  feature: string
  isPro: boolean
  preview?: boolean
}

export default function ProGate({ children, feature, isPro, preview = true }: ProGateProps) {
  if (isPro) return <>{children}</>

  return (
    <div className="relative">
      {preview && (
        <div className="pointer-events-none select-none" style={{ filter: 'blur(2px)', opacity: 0.5 }}>
          {children}
        </div>
      )}
      <div className={`${preview ? 'absolute inset-0' : ''} flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-lg border border-[#E4E2DC] p-4 text-center`}>
        <div className="w-8 h-8 rounded-full bg-[#F5F4F0] border border-[#E4E2DC] flex items-center justify-center mb-2">
          <Lock size={14} className="text-[#B07D2A]" />
        </div>
        <p className="text-[11px] font-semibold text-[#1C1B18] mb-0.5">{feature}</p>
        <p className="text-[10px] text-[#9B9890] mb-3">Available on Pro</p>
        <Link
          href="/upgrade"
          className="px-3 py-1.5 bg-[#1C1B18] text-white text-[11px] font-medium rounded-md hover:bg-[#2F2F2F] transition-colors duration-150"
        >
          Upgrade to Pro
        </Link>
      </div>
    </div>
  )
}

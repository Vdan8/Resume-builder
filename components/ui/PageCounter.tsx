'use client'

import { useEffect, useRef, useState } from 'react'
import { COUNTRY_CONFIG } from '@/lib/country-config'
import { CountryCode } from '@/types/resume'

interface PageCounterProps {
  country: CountryCode
  previewRef: React.RefObject<HTMLDivElement | null>
}

const A4_HEIGHT = 1123

export default function PageCounter({ country, previewRef }: PageCounterProps) {
  const [pageCount, setPageCount] = useState(1)
  const config = COUNTRY_CONFIG[country]
  const maxPages = config.maxPages

  useEffect(() => {
    if (!previewRef.current) return
    const observer = new ResizeObserver(() => {
      if (!previewRef.current) return
      const height = previewRef.current.scrollHeight
      const pages = height / A4_HEIGHT
      setPageCount(parseFloat(pages.toFixed(1)))
    })
    observer.observe(previewRef.current)
    return () => observer.disconnect()
  }, [previewRef])

  const pages = Math.ceil(pageCount)
  const isAmber = pageCount > maxPages
  const isRed = pageCount > maxPages + 0.5

  const color = isRed ? 'text-[#DC2626]' : isAmber ? 'text-[#D97706]' : 'text-[#6B6960]'

  return (
    <span className={`text-[11px] font-medium tabular-nums ${color}`}>
      {pageCount.toFixed(1)} / {pages} {pages === 1 ? 'page' : 'pages'}
    </span>
  )
}

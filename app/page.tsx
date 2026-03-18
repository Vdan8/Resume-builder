'use client'

import { useState } from 'react'
import { ComparisonResult, ComparisonInput } from '@/types'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ComparisonForm } from '@/components/tool/ComparisonForm'
import { ResultsSection } from '@/components/results/ResultsSection'
import { ResultsSkeleton } from '@/components/ui/Skeleton'

export default function HomePage() {
  const [result, setResult] = useState<ComparisonResult | null>(null)
  const [input, setInput] = useState<ComparisonInput | null>(null)
  const [loading, setLoading] = useState(false)

  function handleResult(res: ComparisonResult, inp: ComparisonInput) {
    setResult(res)
    setInput(inp)
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="font-instrument-serif text-4xl sm:text-5xl text-[#1C1B18] leading-tight mb-3">
            What&apos;s your salary really worth abroad?
          </h1>
          <p className="text-[#6B6960] text-lg">
            Tax-adjusted. PPP-corrected. City-level detail.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-[#E4E2DC] p-6 shadow-sm">
          <ComparisonForm
            onResult={handleResult}
            onLoading={setLoading}
          />
        </div>

        {/* Results */}
        <div id="results">
          {loading && <ResultsSkeleton />}
          {!loading && result && input && (
            <ResultsSection result={result} input={input} />
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

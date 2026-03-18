import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ResultsSection } from '@/components/results/ResultsSection'
import { ComparisonForm } from '@/components/tool/ComparisonForm'
import { runComparison } from '@/lib/engines/comparison-engine'
import { parseSlug, parseComparisonSearchParams } from '@/lib/slug-parser'
import { getCityById } from '@/lib/data/cities'
import { TOP_COMPARISONS } from '@/lib/data/top-comparisons'

interface PageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateStaticParams() {
  return TOP_COMPARISONS.map(({ from, to }) => ({
    slug: `${from}-${to}`,
  }))
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const sp = await searchParams
  const parsed = parseSlug(slug)
  if (!parsed) return { title: 'SalaryScope' }

  try {
    const sourceCity = getCityById(parsed.sourceCityId)
    const targetCity = getCityById(parsed.targetCityId)

    const salary = sp.salary ? Number(sp.salary) : null
    const salaryText = salary
      ? ` earning ${sourceCity.currencySymbol}${Math.round(salary / 1000)}K`
      : ''

    return {
      title: `${sourceCity.name} vs ${targetCity.name} Salary Comparison 2026 | SalaryScope`,
      description: `${sourceCity.flag} ${sourceCity.name}${salaryText}: compare take-home pay, purchasing power and cost of living in ${targetCity.flag} ${targetCity.name}. Tax-adjusted, PPP-corrected.`,
      openGraph: {
        title: `${sourceCity.name} → ${targetCity.name}: Is it worth moving?`,
        description: `Detailed salary comparison with tax breakdown, cost of living, and lifestyle score.`,
      },
    }
  } catch {
    return { title: 'SalaryScope' }
  }
}

export default async function ComparisonPage({ params, searchParams }: PageProps) {
  const { slug } = await params
  const sp = await searchParams

  const input = parseComparisonSearchParams(slug, sp)

  if (!input) {
    // Try with default salary for the source city
    const parsed = parseSlug(slug)
    if (!parsed) notFound()

    try {
      const sourceCity = getCityById(parsed.sourceCityId)
      const defaultInput = {
        sourceCityId: parsed.sourceCityId,
        targetCityId: parsed.targetCityId,
        grossSalary: sourceCity.avgSalaries.softwareEngineer,
        currency: sourceCity.currency,
        lifestyle: 'comfortable' as const,
        familySize: 'single' as const,
      }
      const result = await runComparison(defaultInput)

      return (
        <>
          <Navbar />
          <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white rounded-2xl border border-[#E4E2DC] p-6 shadow-sm mb-6">
              <p className="text-xs text-[#9B9890] mb-4">
                Showing default comparison for a software engineer. Adjust the salary and parameters below.
              </p>
              <ComparisonForm
                onResult={() => {}}
                onLoading={() => {}}
                initialInput={defaultInput}
              />
            </div>
            <ResultsSection result={result} input={defaultInput} />
          </main>
          <Footer />
        </>
      )
    } catch {
      notFound()
    }
  }

  try {
    const result = await runComparison(input)

    return (
      <>
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="bg-white rounded-2xl border border-[#E4E2DC] p-6 shadow-sm mb-6">
            <ComparisonForm
              onResult={() => {}}
              onLoading={() => {}}
              initialInput={input}
            />
          </div>
          <ResultsSection result={result} input={input} />
        </main>
        <Footer />
      </>
    )
  } catch {
    notFound()
  }
}

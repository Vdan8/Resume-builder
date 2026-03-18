import { ComparisonInput, LifestyleTier, FamilySize } from '@/types'
import { CITIES, getCityById } from './data/cities'

export function generateSlug(input: ComparisonInput): string {
  return `${input.sourceCityId}-${input.targetCityId}`
}

export interface ParsedSlug {
  sourceCityId: string
  targetCityId: string
}

export function parseSlug(slug: string): ParsedSlug | null {
  // Try to find the split point by matching city IDs
  // Slug format: {sourceCityId}-{targetCityId}
  // City IDs can contain hyphens (e.g. 'san-francisco', 'new-york')
  const cityIds = CITIES.map((c) => c.id)

  for (const sourceId of cityIds) {
    if (slug.startsWith(sourceId + '-')) {
      const remainder = slug.slice(sourceId.length + 1)
      if (cityIds.includes(remainder)) {
        return { sourceCityId: sourceId, targetCityId: remainder }
      }
    }
  }

  return null
}

export function buildShareUrl(input: ComparisonInput): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? ''
  const slug = generateSlug(input)
  const params = new URLSearchParams({
    salary: String(input.grossSalary),
    currency: input.currency,
    lifestyle: input.lifestyle,
    family: input.familySize,
  })
  return `${baseUrl}/compare/${slug}?${params.toString()}`
}

export function parseComparisonSearchParams(
  slug: string,
  searchParams: Record<string, string | string[] | undefined>
): ComparisonInput | null {
  const parsed = parseSlug(slug)
  if (!parsed) return null

  const salary = Number(searchParams.salary)
  if (!salary || salary <= 0) return null

  const currency = String(searchParams.currency ?? 'USD')
  const lifestyle = (searchParams.lifestyle ?? 'comfortable') as LifestyleTier
  const familySize = (searchParams.family ?? 'single') as FamilySize

  try {
    getCityById(parsed.sourceCityId)
    getCityById(parsed.targetCityId)
  } catch {
    return null
  }

  return {
    sourceCityId: parsed.sourceCityId,
    targetCityId: parsed.targetCityId,
    grossSalary: salary,
    currency,
    lifestyle,
    familySize,
  }
}

import { CountryCode, TaxCalculation, BracketItem, TaxConfig } from '@/types'
import { TAX_CONFIGS } from '../data/tax-brackets'

function getMarginalRate(grossAnnual: number, config: TaxConfig): number {
  const taxable = Math.max(0, grossAnnual - config.personalAllowance)
  let marginal = 0

  for (const bracket of config.brackets) {
    if (taxable > bracket.min) {
      marginal = bracket.rate
    }
  }

  // Also consider social security marginal
  if (config.socialSecurity) {
    const ss = config.socialSecurity
    const taxableBase = grossAnnual - ss.threshold
    if (taxableBase > 0) {
      if (ss.upperThreshold && grossAnnual > ss.upperThreshold) {
        marginal += ss.upperRate ?? 0
      } else {
        marginal += ss.rate
      }
    }
  }

  return Math.min(marginal, 0.99)
}

export function calculateTax(
  grossAnnual: number,
  countryCode: CountryCode,
  _currency: string
): TaxCalculation {
  const config = TAX_CONFIGS[countryCode]
  const taxable = Math.max(0, grossAnnual - config.personalAllowance)

  // 1. Income tax via bracket progression
  let incomeTax = 0
  const bracketBreakdown: BracketItem[] = []

  for (const bracket of config.brackets) {
    if (taxable <= bracket.min) break
    const taxableInBracket = Math.min(taxable, bracket.max) - bracket.min
    const taxInBracket = taxableInBracket * bracket.rate
    incomeTax += taxInBracket
    if (taxInBracket > 0) {
      bracketBreakdown.push({
        label: bracket.label,
        amount: taxInBracket,
        rate: bracket.rate,
      })
    }
  }

  // 2. Social security / national insurance
  let socialSecurity = 0
  if (config.socialSecurity) {
    const ss = config.socialSecurity
    const taxableBase = Math.max(0, grossAnnual - ss.threshold)
    if (ss.upperThreshold) {
      const primaryBand = Math.min(taxableBase, ss.upperThreshold - ss.threshold)
      const upperBand = Math.max(0, taxableBase - (ss.upperThreshold - ss.threshold))
      socialSecurity = primaryBand * ss.rate + upperBand * (ss.upperRate ?? 0)
    } else {
      socialSecurity = taxableBase * ss.rate
    }
  }

  // 3. Additional levies
  let additionalLevies = 0
  if (config.additionalLevies) {
    for (const levy of config.additionalLevies) {
      if (!levy.threshold || grossAnnual > levy.threshold) {
        additionalLevies += grossAnnual * levy.rate
      }
    }
  }

  const totalDeductions = incomeTax + socialSecurity + additionalLevies
  const netAnnual = grossAnnual - totalDeductions

  return {
    grossAnnual,
    incomeTax,
    socialSecurity,
    additionalLevies,
    totalDeductions,
    netAnnual,
    netMonthly: netAnnual / 12,
    effectiveTaxRate: grossAnnual > 0 ? totalDeductions / grossAnnual : 0,
    marginalTaxRate: getMarginalRate(grossAnnual, config),
    bracketBreakdown,
  }
}

// Binary search to find gross salary that yields a given net annual
export function reverseCalculateTax(
  targetNetAnnual: number,
  countryCode: CountryCode
): number {
  let low = targetNetAnnual
  let high = targetNetAnnual * 4

  for (let i = 0; i < 50; i++) {
    const mid = (low + high) / 2
    const calc = calculateTax(mid, countryCode, '')
    if (Math.abs(calc.netAnnual - targetNetAnnual) < 1) break
    if (calc.netAnnual < targetNetAnnual) {
      low = mid
    } else {
      high = mid
    }
  }

  return (low + high) / 2
}

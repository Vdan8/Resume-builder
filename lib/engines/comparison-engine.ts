import {
  ComparisonInput,
  ComparisonResult,
  CityResult,
  VerdictType,
  City,
  TaxCalculation,
  MonthlyCosts,
  LifestyleScore,
} from '@/types'
import { getCityById } from '../data/cities'
import { getFXRates, convertCurrency } from '../fx-cache'
import { calculateTax, reverseCalculateTax } from './tax-engine'
import { calculateMonthlyCosts } from './cost-engine'
import { calculateLifestyleScore } from './lifestyle-score'
import { generateSlug } from '../slug-parser'

function buildCityResult(
  city: City,
  taxCalc: TaxCalculation,
  monthlyCosts: MonthlyCosts,
  lifestyleScore: LifestyleScore,
  fxRates: Record<string, number>
): CityResult {
  const monthlySavings = taxCalc.netMonthly - monthlyCosts.total
  const savingsRate =
    taxCalc.netMonthly > 0 ? (monthlySavings / taxCalc.netMonthly) * 100 : 0

  const fxRate = fxRates[city.currency] ?? 1
  // Convert to USD using FX then apply PPP factor
  const netMonthlyIncomePPP = (taxCalc.netMonthly / fxRate) * city.pppFactor
  const salaryInUSD = taxCalc.grossAnnual / fxRate
  const salaryPPPAdjusted = salaryInUSD * city.pppFactor

  return {
    city,
    taxCalc,
    monthlyCosts,
    netMonthlyIncome: taxCalc.netMonthly,
    netMonthlyIncomePPP,
    monthlySavings,
    savingsRate,
    lifestyleScore,
    fxRate,
    salaryInUSD,
    salaryPPPAdjusted,
  }
}

function calculateVerdict(
  pppDelta: number,
  scoreDelta: number
): VerdictType {
  if (pppDelta >= 0.25) return 'significantly_better'
  if (pppDelta >= 0.10) return 'better'
  if (pppDelta <= -0.25) return 'significantly_worse'
  if (pppDelta <= -0.10) return 'worse'
  // Mixed: small PPP change, consider score
  return 'mixed'
}

function generateVerdictText(
  sourceCity: City,
  targetCity: City,
  pppDelta: number,
  sourceSavings: number,
  targetSavings: number,
  sourceSalaryLabel: string,
  targetSalaryLabel: string
): string {
  const direction = pppDelta > 0 ? 'more' : 'less'
  const pppPct = Math.abs(Math.round(pppDelta * 100))

  if (Math.abs(pppDelta) < 0.05) {
    return `Moving from ${sourceCity.name} to ${targetCity.name} offers roughly equivalent purchasing power — your lifestyle stays similar, but the experience changes.`
  }

  const savingsComparison =
    targetSavings > sourceSavings * 1.5
      ? ` with significantly more monthly savings`
      : targetSavings > sourceSavings
      ? ` with slightly more monthly savings`
      : targetSavings < sourceSavings * 0.5
      ? ` but with notably less monthly savings`
      : ` but with slightly less monthly savings`

  if (pppDelta >= 0.25) {
    return `Moving from ${sourceCity.name} to ${targetCity.name} at ${targetSalaryLabel} is a strong financial upgrade — ${pppPct}% more purchasing power${savingsComparison}.`
  }
  if (pppDelta >= 0.10) {
    return `Taking this ${targetCity.name} role gives you ${pppPct}% ${direction} purchasing power than your current ${sourceCity.name} salary${savingsComparison}.`
  }
  if (pppDelta <= -0.25) {
    return `Moving from ${sourceCity.name} to ${targetCity.name} on ${targetSalaryLabel} means ${pppPct}% less purchasing power. Make sure the salary reflects the cost of living difference.`
  }
  if (pppDelta <= -0.10) {
    return `${targetCity.name} to ${sourceCity.name} is a lifestyle upgrade on paper, but the numbers tell a more complicated story — ${pppPct}% less purchasing power.`
  }
  return `Moving from ${sourceCity.name} to ${targetCity.name} offers roughly ${pppPct}% ${direction} purchasing power${savingsComparison}.`
}

export async function runComparison(input: ComparisonInput): Promise<ComparisonResult> {
  const sourceCity = getCityById(input.sourceCityId)
  const targetCity = getCityById(input.targetCityId)
  const fxRates = await getFXRates()

  // Convert input salary to source city currency
  const grossInSourceCurrency = convertCurrency(
    input.grossSalary,
    input.currency,
    sourceCity.currency,
    fxRates
  )

  // Convert to target city currency (raw FX — what the market rate salary would be)
  const grossInTargetCurrency = convertCurrency(
    grossInSourceCurrency,
    sourceCity.currency,
    targetCity.currency,
    fxRates
  )

  // Run tax calculations
  const sourceTax = calculateTax(grossInSourceCurrency, sourceCity.countryCode, sourceCity.currency)
  const targetTax = calculateTax(grossInTargetCurrency, targetCity.countryCode, targetCity.currency)

  // Calculate monthly costs
  const sourceCosts = calculateMonthlyCosts(sourceCity, input.lifestyle, input.familySize)
  const targetCosts = calculateMonthlyCosts(targetCity, input.lifestyle, input.familySize)

  // Lifestyle scores
  const sourceScore = calculateLifestyleScore(sourceTax, sourceCosts, sourceCity)
  const targetScore = calculateLifestyleScore(targetTax, targetCosts, targetCity)

  // PPP-adjusted comparison (normalize to USD purchasing power)
  const sourceFxRate = fxRates[sourceCity.currency] ?? 1
  const targetFxRate = fxRates[targetCity.currency] ?? 1
  const sourceNetPPP = (sourceTax.netMonthly / sourceFxRate) * sourceCity.pppFactor
  const targetNetPPP = (targetTax.netMonthly / targetFxRate) * targetCity.pppFactor

  // Monthly savings
  const sourceSavings = sourceTax.netMonthly - sourceCosts.total
  const targetSavings = targetTax.netMonthly - targetCosts.total

  // Calculate minimum salary needed in target city to match current purchasing power
  const sourceNetPPPMonthly = sourceNetPPP
  const requiredNetTargetLocal = (sourceNetPPPMonthly / targetCity.pppFactor) * targetFxRate
  const requiredNetTargetAnnual = requiredNetTargetLocal * 12
  const minimumTargetSalaryAnnual = reverseCalculateTax(requiredNetTargetAnnual, targetCity.countryCode)
  const minimumTargetSalary = minimumTargetSalaryAnnual / 12

  // Verdict
  const pppDelta = sourceNetPPP > 0 ? (targetNetPPP - sourceNetPPP) / sourceNetPPP : 0
  const verdict = calculateVerdict(pppDelta, targetScore.total - sourceScore.total)

  // Format salary labels for verdict text
  const targetSalaryInTargetCurrency = grossInTargetCurrency
  const targetSalaryLabel = `${targetCity.currencySymbol}${Math.round(targetSalaryInTargetCurrency).toLocaleString()}`
  const sourceSalaryLabel = `${sourceCity.currencySymbol}${Math.round(grossInSourceCurrency).toLocaleString()}`

  const savingsDelta =
    sourceSavings !== 0 ? (targetSavings - sourceSavings) / Math.abs(sourceSavings) : 0

  return {
    source: buildCityResult(sourceCity, sourceTax, sourceCosts, sourceScore, fxRates),
    target: buildCityResult(targetCity, targetTax, targetCosts, targetScore, fxRates),
    verdict,
    verdictText: generateVerdictText(
      sourceCity,
      targetCity,
      pppDelta,
      sourceSavings,
      targetSavings,
      sourceSalaryLabel,
      targetSalaryLabel
    ),
    purchasingPowerDelta: pppDelta,
    savingsDelta,
    minimumTargetSalary,
    idealTargetSalary: minimumTargetSalary * 1.25,
    shareSlug: generateSlug(input),
  }
}

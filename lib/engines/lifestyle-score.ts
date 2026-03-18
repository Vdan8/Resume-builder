import { TaxCalculation, MonthlyCosts, City, LifestyleScore, ScoreComponent } from '@/types'

const SCORE_LABELS: Record<string, string> = {
  savingsRate: 'Savings Rate',
  discretionarySpend: 'Spending Power',
  rentToIncome: 'Rent Affordability',
  healthcareAccess: 'Healthcare Access',
  commuteAffordability: 'Transport Cost',
  diningAffordability: 'Dining & Leisure',
}

function scoreFromRange(value: number, poor: number, ok: number, excellent: number): number {
  if (value <= poor) return 0
  if (value >= excellent) return 100
  if (value <= ok) return ((value - poor) / (ok - poor)) * 50
  return 50 + ((value - ok) / (excellent - ok)) * 50
}

function getScoreDescription(key: string, score: number): string {
  const level = score >= 75 ? 'good' : score >= 50 ? 'moderate' : 'limited'
  const descriptions: Record<string, Record<string, string>> = {
    savingsRate: {
      good: 'Strong savings capacity — building wealth effectively',
      moderate: 'Moderate savings — some room to save each month',
      limited: 'Tight budget — little to no savings potential',
    },
    discretionarySpend: {
      good: 'Comfortable lifestyle spending beyond essentials',
      moderate: 'Some discretionary spending available',
      limited: 'Most income goes to essentials',
    },
    rentToIncome: {
      good: 'Rent is a manageable share of income',
      moderate: 'Rent takes a significant portion of income',
      limited: 'Housing costs are high relative to income',
    },
    healthcareAccess: {
      good: 'Good access to healthcare coverage',
      moderate: 'Healthcare access with some costs',
      limited: 'Limited or expensive healthcare access',
    },
    commuteAffordability: {
      good: 'Transport costs are very affordable',
      moderate: 'Transport costs are reasonable',
      limited: 'Transport is expensive relative to income',
    },
    diningAffordability: {
      good: 'Dining out is affordable',
      moderate: 'Dining out costs are moderate',
      limited: 'Dining out takes a large share of income',
    },
  }
  return descriptions[key]?.[level] ?? ''
}

export function calculateLifestyleScore(
  taxCalc: TaxCalculation,
  costs: MonthlyCosts,
  city: City
): LifestyleScore {
  const netMonthly = Math.max(taxCalc.netMonthly, 1) // Avoid division by zero
  const savings = netMonthly - costs.total
  const savingsRate = Math.max(0, savings / netMonthly)
  const rentToIncome = costs.rent / netMonthly
  const discretionaryRatio = costs.discretionary / netMonthly
  const transportRatio = costs.transport / netMonthly
  const diningRatio = costs.diningOut / netMonthly
  const healthcareRatio = city.publicHealthcare ? 0 : costs.healthcare / netMonthly

  const scores = {
    savingsRate: scoreFromRange(savingsRate, 0, 0.05, 0.35),
    discretionarySpend: scoreFromRange(discretionaryRatio, 0, 0.03, 0.20),
    rentToIncome: scoreFromRange(1 - rentToIncome, 0.4, 0.7, 1.0),
    healthcareAccess: city.publicHealthcare
      ? 100
      : scoreFromRange(1 - healthcareRatio, 0, 0.5, 1.0),
    commuteAffordability: scoreFromRange(1 - transportRatio, 0.9, 0.95, 1.0),
    diningAffordability: scoreFromRange(1 - diningRatio, 0.8, 0.9, 1.0),
  }

  const weights = {
    savingsRate: 0.30,
    discretionarySpend: 0.20,
    rentToIncome: 0.20,
    healthcareAccess: 0.15,
    commuteAffordability: 0.10,
    diningAffordability: 0.05,
  }

  const total = Math.round(
    Object.entries(scores).reduce(
      (sum, [key, score]) => sum + score * weights[key as keyof typeof weights],
      0
    )
  )

  const breakdown: ScoreComponent[] = Object.entries(scores).map(([key, score]) => ({
    label: SCORE_LABELS[key] ?? key,
    score: Math.round(score),
    weight: weights[key as keyof typeof weights],
    description: getScoreDescription(key, score),
  }))

  return {
    total,
    savingsRate: Math.round(scores.savingsRate),
    discretionarySpend: Math.round(scores.discretionarySpend),
    rentToIncome: Math.round(scores.rentToIncome),
    healthcareAccess: Math.round(scores.healthcareAccess),
    commuteAffordability: Math.round(scores.commuteAffordability),
    diningAffordability: Math.round(scores.diningAffordability),
    breakdown,
  }
}

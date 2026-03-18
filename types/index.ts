export type CountryCode = 'IN' | 'US' | 'UK' | 'CA' | 'AU' | 'DE' | 'NL' | 'IE' | 'FR' | 'SE' | 'NG' | 'KE' | 'PH' | 'BR' | 'CO' | 'RO' | 'PL' | 'PK' | 'BD' | 'EG' | 'SG' | 'AE' | 'CH' | 'ID'

export type LifestyleTier = 'frugal' | 'comfortable' | 'premium'

export type FamilySize = 'single' | 'couple' | 'family'

export interface City {
  id: string
  name: string
  country: string
  countryCode: CountryCode
  currency: string
  currencySymbol: string
  flag: string
  region: 'source' | 'target' | 'both'
  costs: CostData
  avgSalaries: AvgSalaries
  taxConfig: TaxConfig
  pppFactor: number
  publicHealthcare: boolean
  publicTransportQuality: 'excellent' | 'good' | 'average' | 'poor'
}

export interface CostData {
  rentOneBed: { center: number; outside: number }
  rentTwoBed: { center: number; outside: number }
  groceries: number
  transport: number
  utilities: number
  internet: number
  diningOut: number
  coffee: number
  gym: number
  healthcare: number
}

export interface AvgSalaries {
  softwareEngineer: number
  dataScientist: number
  productManager: number
  designer: number
  marketingManager: number
  general: number
}

export interface TaxConfig {
  year: number
  currency: string
  personalAllowance: number
  brackets: TaxBracket[]
  socialSecurity?: SocialSecurityConfig
  additionalLevies?: AdditionalLevy[]
}

export interface TaxBracket {
  min: number
  max: number
  rate: number
  label: string
}

export interface SocialSecurityConfig {
  name: string
  threshold: number
  rate: number
  upperThreshold?: number
  upperRate?: number
  employerRate?: number
}

export interface AdditionalLevy {
  name: string
  rate: number
  threshold?: number
}

export interface ComparisonInput {
  sourceCityId: string
  targetCityId: string
  grossSalary: number
  currency: string
  lifestyle: LifestyleTier
  familySize: FamilySize
  roleTitle?: string
}

export interface TaxCalculation {
  grossAnnual: number
  incomeTax: number
  socialSecurity: number
  additionalLevies: number
  totalDeductions: number
  netAnnual: number
  netMonthly: number
  effectiveTaxRate: number
  marginalTaxRate: number
  bracketBreakdown: BracketItem[]
}

export interface BracketItem {
  label: string
  amount: number
  rate: number
}

export interface MonthlyCosts {
  rent: number
  groceries: number
  transport: number
  utilities: number
  internet: number
  diningOut: number
  healthcare: number
  gym: number
  discretionary: number
  total: number
}

export interface LifestyleScore {
  total: number
  savingsRate: number
  discretionarySpend: number
  rentToIncome: number
  healthcareAccess: number
  commuteAffordability: number
  diningAffordability: number
  breakdown: ScoreComponent[]
}

export interface ScoreComponent {
  label: string
  score: number
  weight: number
  description: string
}

export interface CityResult {
  city: City
  taxCalc: TaxCalculation
  monthlyCosts: MonthlyCosts
  netMonthlyIncome: number
  netMonthlyIncomePPP: number
  monthlySavings: number
  savingsRate: number
  lifestyleScore: LifestyleScore
  fxRate: number
  salaryInUSD: number
  salaryPPPAdjusted: number
}

export interface ComparisonResult {
  source: CityResult
  target: CityResult
  verdict: VerdictType
  verdictText: string
  purchasingPowerDelta: number
  savingsDelta: number
  minimumTargetSalary: number
  idealTargetSalary: number
  shareSlug: string
}

export type VerdictType = 'significantly_better' | 'better' | 'mixed' | 'worse' | 'significantly_worse'

export interface FXRate {
  currency: string
  rateToUSD: number
  updatedAt: string
}

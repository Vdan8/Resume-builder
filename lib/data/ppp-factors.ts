import { CountryCode } from '@/types'

// PPP conversion factors relative to USD = 1.0
// Source: World Bank ICP 2024 data
// These represent: how much purchasing power 1 unit of local currency has relative to $1 USD
export const PPP_FACTORS: Record<CountryCode, number> = {
  IN: 0.228,   // India
  UK: 0.720,   // United Kingdom
  US: 1.000,   // United States (baseline)
  CA: 0.840,   // Canada
  AU: 0.760,   // Australia
  DE: 0.780,   // Germany
  NL: 0.800,   // Netherlands
  IE: 0.820,   // Ireland
  FR: 0.760,   // France
  SE: 0.089,   // Sweden (SEK, not krona to dollar)
  NG: 0.152,   // Nigeria
  KE: 0.359,   // Kenya
  PH: 0.273,   // Philippines
  BR: 0.414,   // Brazil
  CO: 0.365,   // Colombia (COP per unit)
  RO: 0.553,   // Romania
  PL: 0.513,   // Poland
  PK: 0.185,   // Pakistan
  BD: 0.228,   // Bangladesh
  EG: 0.082,   // Egypt
  SG: 0.790,   // Singapore
  AE: 0.990,   // UAE
  CH: 1.200,   // Switzerland
  ID: 0.000335, // Indonesia (IDR - very large numbers)
}

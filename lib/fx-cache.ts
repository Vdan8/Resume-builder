import { getSupabaseClient } from './supabase/client'

// Fallback FX rates (approximate)
// All rates: 1 USD = X local currency
const FALLBACK_FX_RATES: Record<string, number> = {
  USD: 1.0,
  INR: 83.5,
  GBP: 0.79,
  CAD: 1.36,
  AUD: 1.53,
  EUR: 0.92,
  SGD: 1.34,
  AED: 3.67,
  NGN: 1580.0,
  KES: 129.0,
  PHP: 56.5,
  BRL: 5.0,
  COP: 4000.0,
  RON: 4.58,
  PLN: 3.95,
  PKR: 278.0,
  BDT: 110.0,
  EGP: 48.5,
  SEK: 10.5,
  CHF: 0.90,
  IDR: 15800.0,
}

let cachedRates: Record<string, number> | null = null
let cacheExpiry = 0

export async function getFXRates(): Promise<Record<string, number>> {
  // Return in-memory cache if fresh (1 hour)
  if (cachedRates && Date.now() < cacheExpiry) {
    return cachedRates
  }

  try {
    const client = getSupabaseClient()
    if (!client) {
      return FALLBACK_FX_RATES
    }

    const { data, error } = await client.from('fx_rates').select('currency, rate_to_usd')

    if (error || !data || data.length === 0) {
      return FALLBACK_FX_RATES
    }

    const rates: Record<string, number> = { USD: 1.0 }
    for (const row of data as Array<{ currency: string; rate_to_usd: number }>) {
      // rate_to_usd = how many USD per 1 local currency unit
      // We need: how many local currency units per 1 USD
      rates[row.currency] = 1 / row.rate_to_usd
    }

    cachedRates = { ...FALLBACK_FX_RATES, ...rates }
    cacheExpiry = Date.now() + 60 * 60 * 1000 // 1 hour

    return cachedRates
  } catch {
    return FALLBACK_FX_RATES
  }
}

export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  fxRates: Record<string, number>
): number {
  if (fromCurrency === toCurrency) return amount

  const fromRate = fxRates[fromCurrency] ?? 1
  const toRate = fxRates[toCurrency] ?? 1

  // amount in fromCurrency → USD → toCurrency
  const amountInUSD = amount / fromRate
  return amountInUSD * toRate
}

import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'

const CURRENCIES = [
  'INR', 'GBP', 'CAD', 'AUD', 'EUR', 'SGD', 'AED',
  'NGN', 'KES', 'PHP', 'BRL', 'COP', 'RON', 'PLN',
  'PKR', 'BDT', 'EGP', 'SEK', 'CHF', 'IDR',
]

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const apiKey = process.env.FX_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'FX API key not configured' }, { status: 500 })
  }

  try {
    const res = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`
    )
    const data = (await res.json()) as {
      conversion_rates: Record<string, number>
    }

    const upserts = CURRENCIES.map((currency) => ({
      currency,
      rate_to_usd: 1 / (data.conversion_rates[currency] ?? 1),
      updated_at: new Date().toISOString(),
    }))

    const { error } = await supabaseAdmin
      .from('fx_rates')
      .upsert(upserts, { onConflict: 'currency' })

    if (error) {
      console.error('Supabase upsert error:', error)
      return NextResponse.json({ error: 'Database update failed' }, { status: 500 })
    }

    return NextResponse.json({ updated: CURRENCIES.length, currencies: CURRENCIES })
  } catch (error) {
    console.error('FX rate fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch FX rates' }, { status: 500 })
  }
}

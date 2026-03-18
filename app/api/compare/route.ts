import { NextResponse } from 'next/server'
import { ComparisonInput } from '@/types'
import { runComparison } from '@/lib/engines/comparison-engine'

export async function POST(req: Request) {
  let input: ComparisonInput
  try {
    input = (await req.json()) as ComparisonInput
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!input.sourceCityId || !input.targetCityId || !input.grossSalary) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (input.sourceCityId === input.targetCityId) {
    return NextResponse.json({ error: 'Cities must be different' }, { status: 400 })
  }

  if (input.grossSalary <= 0 || input.grossSalary > 100_000_000) {
    return NextResponse.json({ error: 'Invalid salary amount' }, { status: 400 })
  }

  try {
    const result = await runComparison(input)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Comparison error:', error)
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 })
  }
}

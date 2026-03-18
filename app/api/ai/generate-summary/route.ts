import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile } = await supabase.from('profiles').select('plan').eq('id', user.id).single()
    if (profile?.plan !== 'pro') {
      return NextResponse.json({ error: 'pro_required' }, { status: 403 })
    }

    const { country, latestRole, latestCompany, yearsExp, topSkills, careerSummary } = await req.json()

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      system: `You are a professional resume writer. Generate a compelling 3-sentence professional summary based on the provided experience. Tailor for the target country's conventions. No first-person pronouns. Return only the summary text.`,
      messages: [
        {
          role: 'user',
          content: `Target country: ${country}
Current role: ${latestRole} at ${latestCompany}
Years of experience: ${yearsExp}
Top skills: ${topSkills?.join(', ')}
Career history summary: ${careerSummary}`,
        },
      ],
    })

    const result = message.content[0].type === 'text' ? message.content[0].text.trim() : ''

    return NextResponse.json({ result })
  } catch (error) {
    console.error('AI summary error:', error)
    return NextResponse.json({ error: 'AI unavailable' }, { status: 500 })
  }
}

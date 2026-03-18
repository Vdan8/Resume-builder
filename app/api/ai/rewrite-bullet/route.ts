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

    const { bullet, role, company } = await req.json()

    if (!bullet) {
      return NextResponse.json({ error: 'Bullet text is required' }, { status: 400 })
    }

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 150,
      system: `You are a professional resume writer. Rewrite the provided bullet point to be stronger, more achievement-oriented, and ATS-optimized. Start with a strong action verb. Quantify impact where possible (use placeholders like [X%] or [$Xk] if no numbers provided). Keep it under 20 words. Return only the rewritten bullet, no explanation.`,
      messages: [
        {
          role: 'user',
          content: `Role: ${role || 'Professional'} at ${company || 'Company'}\nBullet: ${bullet}`,
        },
      ],
    })

    const result = message.content[0].type === 'text' ? message.content[0].text.trim() : bullet

    return NextResponse.json({ result })
  } catch (error) {
    console.error('AI rewrite error:', error)
    return NextResponse.json({ error: 'AI unavailable' }, { status: 500 })
  }
}

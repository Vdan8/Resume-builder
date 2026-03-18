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

    const { roles, existingSkills } = await req.json()

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      system: `You are a professional resume advisor. Based on the job titles provided, suggest 5-10 relevant technical skills the candidate may have but hasn't listed. Return only a JSON array of skill strings, nothing else.`,
      messages: [
        {
          role: 'user',
          content: `Job titles: ${roles?.join(', ')}
Already listed skills: ${existingSkills?.join(', ')}`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text.trim() : '[]'
    let result: string[] = []

    try {
      result = JSON.parse(text)
      if (!Array.isArray(result)) result = []
    } catch {
      result = []
    }

    return NextResponse.json({ result })
  } catch (error) {
    console.error('AI suggest skills error:', error)
    return NextResponse.json({ error: 'AI unavailable' }, { status: 500 })
  }
}

import { NextResponse } from 'next/server'
import { ResumeData } from '@/types/resume'
import { generateATSText } from '@/lib/ats-export'

export async function POST(req: Request) {
  try {
    const body: { resume: ResumeData } = await req.json()
    const { resume } = body
    const text = generateATSText(resume)

    return new Response(text, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': `attachment; filename="${resume.meta.title || 'resume'}.txt"`,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Text export failed' }, { status: 500 })
  }
}

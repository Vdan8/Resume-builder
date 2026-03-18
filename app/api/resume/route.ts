import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateResumeSlug } from '@/lib/slugify'
import { createDefaultResume } from '@/lib/default-resume'

export async function POST() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check resume count for free users
    const { data: profile } = await supabase.from('profiles').select('plan').eq('id', user.id).single()
    if (profile?.plan === 'free') {
      const { count } = await supabase.from('resumes').select('*', { count: 'exact', head: true }).eq('user_id', user.id)
      if ((count ?? 0) >= 1) {
        return NextResponse.json({ error: 'free_limit_reached' }, { status: 403 })
      }
    }

    const resume = createDefaultResume()
    const slug = generateResumeSlug('', '')
    resume.meta.slug = slug

    const { data, error } = await supabase.from('resumes').insert({
      user_id: user.id,
      title: 'My Resume',
      slug,
      data: resume,
      template: 'classic',
      country: 'US',
    }).select().single()

    if (error) throw error

    return NextResponse.json({ resume: data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data, error } = await supabase
      .from('resumes')
      .select('id, title, slug, template, country, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({ resumes: data })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

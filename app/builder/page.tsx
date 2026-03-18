import { redirect } from 'next/navigation'
import { v4 as uuidv4 } from 'uuid'
import { generateResumeSlug } from '@/lib/slugify'
import { createDefaultResume } from '@/lib/default-resume'

// Creates a new resume and redirects to the editor
export default async function BuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>
}) {
  const params = await searchParams
  const resume = createDefaultResume()

  // If template is provided via query param
  const validTemplates = ['classic', 'modern', 'minimal', 'executive', 'ats-pure']
  if (params.template && validTemplates.includes(params.template)) {
    resume.meta.template = params.template as typeof resume.meta.template
  }

  resume.meta.slug = generateResumeSlug('', '')

  // In a real app, we'd save to DB here and redirect
  // For now, redirect to a new editor with a generated ID
  redirect(`/builder/${resume.meta.id}`)
}

import { createDefaultResume } from '@/lib/default-resume'
import EditorLayout from '@/components/editor/EditorLayout'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditorPage({ params }: Props) {
  const { id } = await params

  // In production, this would fetch from Supabase
  // For now, use default resume with the provided ID
  const resume = createDefaultResume()
  resume.meta.id = id

  // TODO: Check user's plan from Supabase session
  const isPro = false

  return <EditorLayout initialResume={resume} isPro={isPro} resumeId={id} />
}

export const dynamic = 'force-dynamic'

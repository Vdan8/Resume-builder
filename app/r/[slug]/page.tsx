import { notFound } from 'next/navigation'
import ClassicTemplate from '@/components/templates/ClassicTemplate'
import ModernTemplate from '@/components/templates/ModernTemplate'
import MinimalTemplate from '@/components/templates/MinimalTemplate'
import ExecutiveTemplate from '@/components/templates/ExecutiveTemplate'
import ATSPureTemplate from '@/components/templates/ATSPureTemplate'
import { ResumeData, TemplateId } from '@/types/resume'
import Link from 'next/link'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ export?: string }>
}

function getTemplate(templateId: TemplateId) {
  switch (templateId) {
    case 'classic': return ClassicTemplate
    case 'modern': return ModernTemplate
    case 'minimal': return MinimalTemplate
    case 'executive': return ExecutiveTemplate
    case 'ats-pure': return ATSPureTemplate
    default: return ClassicTemplate
  }
}

export default async function PublicResumePage({ params, searchParams }: Props) {
  const { slug } = await params
  const { export: isExport } = await searchParams
  const forExport = isExport === 'true'

  // In production, fetch from Supabase by slug
  // const supabase = await createClient()
  // const { data: resume } = await supabase.from('resumes').select('*').eq('slug', slug).eq('is_public', true).single()
  // if (!resume) notFound()

  // For now, return 404 (no real DB in this scaffold)
  // In production, this would be a real data fetch
  notFound()

  // The code below shows the structure once DB is connected:
  // const resumeData: ResumeData = resume.data
  // const Template = getTemplate(resume.template as TemplateId)
  //
  // if (forExport) {
  //   return <Template data={resumeData} watermark={false} forExport={true} />
  // }
  //
  // return (
  //   <div className="min-h-screen bg-[#F5F4F0] py-8">
  //     <div className="flex justify-center">
  //       <Template data={resumeData} watermark={false} forExport={false} />
  //     </div>
  //     <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E4E2DC] py-3 px-6 flex justify-center">
  //       <Link href="/" className="text-[12px] text-[#6B6960] hover:text-[#1C1B18]">
  //         Build your resume → ResumeBoard
  //       </Link>
  //     </div>
  //   </div>
  // )
}

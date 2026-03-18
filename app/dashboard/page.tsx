import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { Plus, FileText, Clock } from 'lucide-react'

export default function DashboardPage() {
  // In production, this would fetch real resumes from Supabase
  const resumes: { id: string; title: string; template: string; updatedAt: string }[] = []

  return (
    <div className="min-h-screen bg-[#F5F4F0]">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1
              className="text-2xl font-bold text-[#1C1B18]"
              style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
            >
              My Resumes
            </h1>
            <p className="text-[13px] text-[#6B6960] mt-1">All your resumes in one place</p>
          </div>
          <Link
            href="/builder"
            className="flex items-center gap-2 px-4 py-2 bg-[#1C1B18] text-white text-[13px] font-medium rounded-lg hover:bg-[#2F2F2F] transition-colors"
          >
            <Plus size={15} /> New Resume
          </Link>
        </div>

        {resumes.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#E4E2DC] rounded-xl">
            <FileText size={40} className="text-[#D4D2CC] mx-auto mb-4" />
            <h2 className="text-[16px] font-semibold text-[#1C1B18] mb-2">No resumes yet</h2>
            <p className="text-[13px] text-[#6B6960] mb-6">Create your first resume to get started.</p>
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1B18] text-white text-[13px] font-medium rounded-lg hover:bg-[#2F2F2F] transition-colors"
            >
              <Plus size={14} /> Create resume
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map((r) => (
              <Link
                key={r.id}
                href={`/builder/${r.id}`}
                className="bg-white border border-[#E4E2DC] rounded-xl p-5 hover:border-[#1C1B18] transition-colors group"
              >
                <div className="aspect-[3/4] bg-[#F5F4F0] rounded-lg mb-4 flex items-center justify-center">
                  <FileText size={32} className="text-[#D4D2CC]" />
                </div>
                <div className="font-semibold text-[14px] text-[#1C1B18] group-hover:text-[#1C1B18]">{r.title}</div>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#9B9890]">
                  <Clock size={11} />
                  {r.updatedAt}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F5F4F0] border-b border-[#E4E2DC]">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-[16px] font-bold text-[#1C1B18]" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>
          ResumeBoard
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-[13px] text-[#6B6960] hover:text-[#1C1B18] transition-colors">
            My Resumes
          </Link>
          <Link href="/upgrade" className="text-[13px] text-[#B07D2A] font-medium hover:text-[#8F6320] transition-colors">
            Pro ✦
          </Link>
          <Link href="/builder" className="px-4 py-2 bg-[#1C1B18] text-white text-[13px] font-medium rounded-md hover:bg-[#2F2F2F] transition-colors">
            Build Resume →
          </Link>
        </div>
      </div>
    </nav>
  )
}

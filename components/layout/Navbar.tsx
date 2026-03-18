import Link from 'next/link'

export function Navbar() {
  const visaboardUrl = process.env.NEXT_PUBLIC_VISABOARD_URL ?? '#'
  const resumeboardUrl = process.env.NEXT_PUBLIC_RESUMEBOARD_URL ?? '#'

  return (
    <nav className="border-b border-[#E4E2DC] bg-[#F5F4F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-instrument-serif text-xl text-[#1C1B18] tracking-tight">
          SalaryScope
        </Link>
        <div className="flex items-center gap-6">
          <a
            href={visaboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#6B6960] hover:text-[#1C1B18] transition-colors"
          >
            VisaBoard
          </a>
          <a
            href={resumeboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#6B6960] hover:text-[#1C1B18] transition-colors"
          >
            ResumeBoard
          </a>
        </div>
      </div>
    </nav>
  )
}

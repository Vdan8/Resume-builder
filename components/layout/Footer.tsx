import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#F5F4F0] border-t border-[#E4E2DC] py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <div className="text-[16px] font-bold text-[#1C1B18] mb-2" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>
              ResumeBoard
            </div>
            <p className="text-[13px] text-[#6B6960] max-w-xs">
              Built for international job seekers. Five templates, five countries, one tool.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-[13px]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9B9890] mb-3">Product</div>
              <ul className="space-y-2 text-[#6B6960]">
                <li><Link href="/builder" className="hover:text-[#1C1B18] transition-colors">Resume Builder</Link></li>
                <li><Link href="/upgrade" className="hover:text-[#1C1B18] transition-colors">Pricing</Link></li>
                <li><Link href="/dashboard" className="hover:text-[#1C1B18] transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9B9890] mb-3">Countries</div>
              <ul className="space-y-2 text-[#6B6960]">
                <li>🇺🇸 United States</li>
                <li>🇬🇧 United Kingdom</li>
                <li>🇨🇦 Canada</li>
                <li>🇦🇺 Australia</li>
                <li>🇪🇺 European Union</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-[#E4E2DC] text-[12px] text-[#9B9890]">
          © {new Date().getFullYear()} ResumeBoard. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

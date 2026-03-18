import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { Check, Zap } from 'lucide-react'

const PRO_FEATURES = [
  'Unlimited resumes',
  'All 5 templates (Minimal, Executive, ATS Pure)',
  'All 5 countries (UK, Canada, Australia, EU)',
  'PDF export without watermark',
  'Word (.docx) export',
  'ATS plain text export',
  'AI bullet rewriter (unlimited)',
  'AI summary generator',
  'Shareable resume link',
  'Custom slug (/r/yourname)',
  'Priority support',
]

export default function UpgradePage() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LEMONSQUEEZY_CHECKOUT_URL || '#'

  return (
    <div className="min-h-screen bg-[#F5F4F0]">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 pt-32 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FEF9E7] border border-[#FDE68A] rounded-full text-[12px] text-[#B07D2A] font-medium mb-8">
          <Zap size={12} />
          ResumeBoard Pro
        </div>

        <h1
          className="text-4xl font-bold text-[#1C1B18] mb-4"
          style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
        >
          Unlock everything
        </h1>
        <p className="text-[16px] text-[#6B6960] mb-10">
          Get every template, every country, and AI-powered writing. One price.
        </p>

        <div className="bg-white border-2 border-[#1C1B18] rounded-2xl p-8 mb-8 text-left">
          <div className="flex items-baseline gap-2 mb-8">
            <span
              className="text-5xl font-bold text-[#1C1B18]"
              style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
            >
              $9
            </span>
            <span className="text-[15px] text-[#6B6960]">/ month</span>
          </div>

          <ul className="space-y-3 mb-8">
            {PRO_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[14px] text-[#1C1B18]">
                <span className="w-5 h-5 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-[#16A34A]" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <a
            href={checkoutUrl}
            className="block w-full py-4 bg-[#1C1B18] text-white text-center text-[15px] font-semibold rounded-xl hover:bg-[#2F2F2F] transition-colors duration-150"
          >
            Upgrade to Pro →
          </a>
          <p className="text-center text-[12px] text-[#9B9890] mt-3">
            Cancel anytime. No questions asked.
          </p>
        </div>

        <p className="text-[13px] text-[#6B6960]">
          Already have an account?{' '}
          <Link href="/dashboard" className="text-[#1C1B18] font-medium hover:underline">
            Go to dashboard
          </Link>
        </p>
      </div>
    </div>
  )
}

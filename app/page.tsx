import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ClassicTemplate from '@/components/templates/ClassicTemplate'
import ModernTemplate from '@/components/templates/ModernTemplate'
import MinimalTemplate from '@/components/templates/MinimalTemplate'
import ExecutiveTemplate from '@/components/templates/ExecutiveTemplate'
import ATSPureTemplate from '@/components/templates/ATSPureTemplate'
import { sampleResume } from '@/lib/default-resume'
import { TemplateId } from '@/types/resume'

type TemplateComponent = React.ComponentType<{
  data: typeof sampleResume
  watermark?: boolean
  forExport?: boolean
}>

const TEMPLATES: { id: TemplateId; label: string; component: TemplateComponent }[] = [
  { id: 'classic', label: 'Classic', component: ClassicTemplate as TemplateComponent },
  { id: 'modern', label: 'Modern', component: ModernTemplate as TemplateComponent },
  { id: 'minimal', label: 'Minimal', component: MinimalTemplate as TemplateComponent },
  { id: 'executive', label: 'Executive', component: ExecutiveTemplate as TemplateComponent },
  { id: 'ats-pure', label: 'ATS Pure', component: ATSPureTemplate as TemplateComponent },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F5F4F0]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E4E2DC] rounded-full text-[12px] text-[#6B6960] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] inline-block" />
          Free to start — no account required
        </div>
        <h1
          className="text-5xl md:text-6xl font-bold text-[#1C1B18] mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
        >
          A resume that gets you<br />the interview.
        </h1>
        <p className="text-[17px] text-[#6B6960] mb-10 max-w-xl mx-auto leading-relaxed">
          Built for international job seekers. Five templates, five countries, one tool.
        </p>
        <Link
          href="/builder"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#1C1B18] text-white text-[15px] font-medium rounded-lg hover:bg-[#2F2F2F] transition-colors duration-150"
        >
          Build your resume free →
        </Link>
      </section>

      {/* Template Preview Strip */}
      <section className="py-16 px-6 bg-white border-y border-[#E4E2DC] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[13px] font-semibold uppercase tracking-widest text-[#9B9890] text-center mb-10">
            5 Professional Templates
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {TEMPLATES.map(({ id, label, component: Template }) => (
              <Link
                key={id}
                href={`/builder?template=${id}`}
                className="flex-shrink-0 group"
              >
                <div
                  className="relative overflow-hidden rounded-lg border border-[#E4E2DC] hover:border-[#1C1B18] transition-colors duration-150"
                  style={{ width: '200px', height: '283px' }}
                >
                  <div
                    style={{
                      transform: 'scale(0.252)',
                      transformOrigin: 'top left',
                      width: '794px',
                      height: '1123px',
                    }}
                  >
                    <Template
                      data={{ ...sampleResume, meta: { ...sampleResume.meta, template: id } }}
                      forExport
                    />
                  </div>
                </div>
                <div className="mt-2 text-center text-[12px] font-medium text-[#6B6960] group-hover:text-[#1C1B18] transition-colors">
                  {label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2
          className="text-3xl font-bold text-[#1C1B18] text-center mb-4"
          style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
        >
          Three steps to your next role
        </h2>
        <p className="text-[15px] text-[#6B6960] text-center mb-12">No fluff, no fuss. Just a great resume.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Fill in your details',
              desc: 'Add your experience, education, and skills. AI helps you write stronger bullets.',
            },
            {
              step: '02',
              title: 'Pick your country + template',
              desc: 'Each country has different conventions. We apply them automatically.',
            },
            {
              step: '03',
              title: 'Export and apply',
              desc: 'Download as PDF, Word, or ATS plain text. Share with a link.',
            },
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-white border border-[#E4E2DC] rounded-xl p-6">
              <div className="text-[11px] font-semibold text-[#9B9890] tracking-widest mb-3">{step}</div>
              <h3 className="text-[16px] font-semibold text-[#1C1B18] mb-2">{title}</h3>
              <p className="text-[13px] text-[#6B6960] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Country Mode */}
      <section className="py-20 px-6 bg-white border-y border-[#E4E2DC]">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl font-bold text-[#1C1B18] text-center mb-4"
            style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
          >
            Optimized for every market
          </h2>
          <p className="text-[15px] text-[#6B6960] text-center mb-12">
            Resume conventions vary wildly between countries. We know the rules.
          </p>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { flag: '🇺🇸', country: 'United States', tip: '1 page max. No photo. Action verbs.' },
              { flag: '🇬🇧', country: 'United Kingdom', tip: '2 pages OK. Personal statement.' },
              { flag: '🇨🇦', country: 'Canada', tip: 'ATS-first. LinkedIn prominent.' },
              { flag: '🇦🇺', country: 'Australia', tip: '2-3 pages. Include referees.' },
              { flag: '🇪🇺', country: 'European Union', tip: 'Photo standard. Europass format.' },
            ].map(({ flag, country, tip }) => (
              <div key={country} className="bg-[#F5F4F0] border border-[#E4E2DC] rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">{flag}</div>
                <div className="text-[12px] font-semibold text-[#1C1B18] mb-1">{country}</div>
                <div className="text-[11px] text-[#6B6960] leading-relaxed">{tip}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Feature */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2
          className="text-3xl font-bold text-[#1C1B18] text-center mb-4"
          style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
        >
          AI that makes you sound better
        </h2>
        <p className="text-[15px] text-[#6B6960] text-center mb-12">
          One click rewrites weak bullets into achievement-focused statements.
        </p>
        <div className="bg-white border border-[#E4E2DC] rounded-xl p-8 max-w-2xl mx-auto">
          <div className="mb-4">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9B9890] mb-2">Before</div>
            <div className="flex items-center gap-3 p-3 bg-[#F5F4F0] rounded-lg text-[13px] text-[#6B6960]">
              <span>•</span>
              Worked on improving the checkout process
            </div>
          </div>
          <div className="flex justify-center my-4 text-[#9B9890] text-[13px]">↓ ✨ AI Rewrite</div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#16A34A] mb-2">After</div>
            <div className="flex items-center gap-3 p-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg text-[13px] text-[#1C1B18]">
              <span>•</span>
              Redesigned checkout flow, reducing cart abandonment by 23% and increasing conversion rate by $2.1M ARR
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-white border-y border-[#E4E2DC]" id="pricing">
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-3xl font-bold text-[#1C1B18] text-center mb-4"
            style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
          >
            Simple pricing
          </h2>
          <p className="text-[15px] text-[#6B6960] text-center mb-12">Start free. Upgrade when you need more.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-[#E4E2DC] rounded-xl p-8">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9B9890] mb-3">Free</div>
              <div
                className="text-4xl font-bold text-[#1C1B18] mb-6"
                style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
              >
                $0
              </div>
              <ul className="space-y-3 mb-8">
                {['1 resume', '2 templates (Classic, Modern)', 'US market only', 'PDF export (with watermark)', 'Live preview'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13px] text-[#6B6960]">
                    <span className="text-[#16A34A]">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/builder"
                className="block w-full py-3 border border-[#E4E2DC] text-center text-[13px] font-medium text-[#1C1B18] rounded-lg hover:border-[#1C1B18] transition-colors"
              >
                Start for free
              </Link>
            </div>
            <div className="border-2 border-[#1C1B18] rounded-xl p-8 relative">
              <div className="absolute -top-3 left-6 px-3 py-1 bg-[#1C1B18] text-white text-[11px] font-semibold rounded-full">
                Most popular
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#B07D2A] mb-3">Pro</div>
              <div
                className="text-4xl font-bold text-[#1C1B18] mb-1"
                style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
              >
                $9
              </div>
              <div className="text-[13px] text-[#6B6960] mb-6">per month</div>
              <ul className="space-y-3 mb-8">
                {[
                  'Unlimited resumes',
                  'All 5 templates',
                  'All 5 countries',
                  'PDF, DOCX, ATS text export',
                  'AI bullet rewriter',
                  'AI summary generator',
                  'Shareable resume link',
                  'Custom slug (/r/yourname)',
                  'No watermark',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13px] text-[#1C1B18]">
                    <span className="text-[#16A34A]">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/upgrade"
                className="block w-full py-3 bg-[#1C1B18] text-white text-center text-[13px] font-medium rounded-lg hover:bg-[#2F2F2F] transition-colors"
              >
                Upgrade to Pro →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VisaBoard CTA */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto text-center bg-white border border-[#E4E2DC] rounded-xl p-10">
          <div className="text-2xl mb-2">🌍</div>
          <h3
            className="text-[20px] font-bold text-[#1C1B18] mb-2"
            style={{ fontFamily: 'var(--font-fraunces), Fraunces, Georgia, serif' }}
          >
            Looking for visa-sponsored jobs?
          </h3>
          <p className="text-[14px] text-[#6B6960] mb-6">
            Find roles in the US, UK, Canada, Australia and EU with employers who sponsor visas.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1C1B18] border border-[#E4E2DC] px-5 py-2.5 rounded-lg hover:border-[#1C1B18] transition-colors"
          >
            Explore VisaBoard →
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

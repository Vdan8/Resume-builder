import { NextResponse } from 'next/server'
import { ResumeData } from '@/types/resume'

export async function POST(req: Request) {
  try {
    const body: { resume: ResumeData } = await req.json()
    const { resume } = body

    // Dynamic import to avoid build issues when puppeteer browser is not available
    const puppeteer = (await import('puppeteer')).default

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const resumeId = resume.meta.id

    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      headless: true,
    })

    try {
      const page = await browser.newPage()
      await page.setViewport({ width: 794, height: 1123 })
      await page.goto(`${appUrl}/r/${resumeId}?export=true`, {
        waitUntil: 'networkidle0',
        timeout: 30000,
      })
      await page.evaluateHandle('document.fonts.ready')

      const pdf = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: { top: '0', right: '0', bottom: '0', left: '0' },
      })

      return new Response(Buffer.from(pdf).toString('base64'), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${resume.meta.title || 'resume'}.pdf"`,
          'Content-Transfer-Encoding': 'base64',
        },
      })
    } finally {
      await browser.close()
    }
  } catch (error) {
    console.error('PDF export error:', error)
    return NextResponse.json({ error: 'PDF generation failed' }, { status: 500 })
  }
}

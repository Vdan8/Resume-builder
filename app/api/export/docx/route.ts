import { NextResponse } from 'next/server'
import { ResumeData } from '@/types/resume'
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx'

function formatDate(date: string): string {
  if (!date) return ''
  const [year, month] = date.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthName = months[parseInt(month) - 1] || ''
  return monthName ? `${monthName} ${year}` : year
}

function sectionHeading(text: string): Paragraph {
  return new Paragraph({
    text: text.toUpperCase(),
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 80 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 4, color: '1C1B18' },
    },
  })
}

export async function POST(req: Request) {
  try {
    const body: { resume: ResumeData } = await req.json()
    const { resume } = body
    const { personal, experience, education, skills, projects, certifications } = resume

    const paragraphs: Paragraph[] = []

    // Header
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: `${personal.firstName} ${personal.lastName}`.trim(),
            bold: true,
            size: 36,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: personal.title, size: 24, italics: true })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: [personal.email, personal.phone, personal.location, personal.linkedin, personal.github]
              .filter(Boolean)
              .join('  |  '),
            size: 18,
          }),
        ],
        spacing: { after: 200 },
      })
    )

    // Summary
    if (personal.summary) {
      paragraphs.push(
        sectionHeading('Summary'),
        new Paragraph({ text: personal.summary, spacing: { after: 120 } })
      )
    }

    // Experience
    if (experience.length > 0) {
      paragraphs.push(sectionHeading('Work Experience'))
      for (const exp of experience) {
        const dateRange = `${formatDate(exp.startDate)} – ${exp.current ? 'Present' : formatDate(exp.endDate)}`
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({ text: exp.role, bold: true }),
              new TextRun({ text: exp.company ? ` — ${exp.company}` : '' }),
              new TextRun({ text: `  ${dateRange}`, color: '666666' }),
            ],
            spacing: { before: 120, after: 40 },
          })
        )
        if (exp.location) {
          paragraphs.push(new Paragraph({
            children: [new TextRun({ text: exp.location, size: 18, color: '888888' })],
            spacing: { after: 40 },
          }))
        }
        for (const bullet of exp.bullets) {
          if (bullet) {
            paragraphs.push(new Paragraph({ text: bullet, bullet: { level: 0 }, spacing: { after: 20 } }))
          }
        }
      }
    }

    // Education
    if (education.length > 0) {
      paragraphs.push(sectionHeading('Education'))
      for (const edu of education) {
        const dateRange = `${formatDate(edu.startDate)} – ${formatDate(edu.endDate)}`
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({ text: `${edu.degree}${edu.field ? ` in ${edu.field}` : ''}`, bold: true }),
              new TextRun({ text: edu.institution ? ` — ${edu.institution}` : '' }),
              new TextRun({ text: `  ${dateRange}`, color: '666666' }),
            ],
            spacing: { before: 120, after: 40 },
          })
        )
        if (edu.grade) {
          paragraphs.push(new Paragraph({
            children: [new TextRun({ text: `Grade: ${edu.grade}`, size: 18, color: '888888' })],
            spacing: { after: 60 },
          }))
        }
      }
    }

    // Skills
    if (skills.technical.length > 0 || skills.tools.length > 0) {
      paragraphs.push(sectionHeading('Skills'))
      if (skills.technical.length > 0) {
        paragraphs.push(new Paragraph({
          children: [
            new TextRun({ text: 'Technical: ', bold: true }),
            new TextRun({ text: skills.technical.join(', ') }),
          ],
          spacing: { after: 60 },
        }))
      }
      if (skills.tools.length > 0) {
        paragraphs.push(new Paragraph({
          children: [
            new TextRun({ text: 'Tools: ', bold: true }),
            new TextRun({ text: skills.tools.join(', ') }),
          ],
          spacing: { after: 60 },
        }))
      }
      if (skills.languages.length > 0) {
        paragraphs.push(new Paragraph({
          children: [
            new TextRun({ text: 'Languages: ', bold: true }),
            new TextRun({ text: skills.languages.map((l) => `${l.language} (${l.level})`).join(', ') }),
          ],
          spacing: { after: 60 },
        }))
      }
    }

    // Projects
    if (projects.length > 0) {
      paragraphs.push(sectionHeading('Projects'))
      for (const p of projects) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({ text: p.name, bold: true }),
              p.url ? new TextRun({ text: ` — ${p.url}`, color: '666666' }) : new TextRun(''),
            ],
            spacing: { before: 120, after: 40 },
          })
        )
        if (p.description) {
          paragraphs.push(new Paragraph({ text: p.description, spacing: { after: 40 } }))
        }
        if (p.tech.length > 0) {
          paragraphs.push(new Paragraph({
            children: [new TextRun({ text: p.tech.join(', '), color: '888888' })],
            spacing: { after: 80 },
          }))
        }
      }
    }

    const doc = new Document({
      sections: [{ properties: {}, children: paragraphs }],
    })

    const buffer = await Packer.toBuffer(doc)
    const uint8 = new Uint8Array(buffer)

    return new Response(uint8, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${resume.meta.title || 'resume'}.docx"`,
      },
    })
  } catch (error) {
    console.error('DOCX export error:', error)
    return NextResponse.json({ error: 'DOCX generation failed' }, { status: 500 })
  }
}

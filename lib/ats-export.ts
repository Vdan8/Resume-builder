import { ResumeData } from '@/types/resume'

function formatDate(date: string): string {
  if (!date) return ''
  const [year, month] = date.split('-')
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]
  const monthName = months[parseInt(month) - 1] || ''
  return monthName ? `${monthName} ${year}` : year
}

export function generateATSText(resume: ResumeData): string {
  const { personal, experience, education, skills, projects, certifications } = resume
  const lines: string[] = []

  const name = `${personal.firstName} ${personal.lastName}`.trim()
  if (name) lines.push(name.toUpperCase())
  if (personal.title) lines.push(personal.title)

  const contactParts = [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedin,
    personal.github,
  ].filter(Boolean)
  if (contactParts.length) lines.push(contactParts.join(' | '))

  if (personal.summary) {
    lines.push('')
    lines.push('SUMMARY')
    lines.push(personal.summary)
  }

  if (experience.length) {
    lines.push('')
    lines.push('EXPERIENCE')
    for (const exp of experience) {
      const dateRange = `${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`
      lines.push(`${exp.role} -- ${exp.company}${exp.location ? `, ${exp.location}` : ''} (${dateRange})`)
      for (const bullet of exp.bullets) {
        if (bullet.trim()) lines.push(`- ${bullet}`)
      }
      lines.push('')
    }
  }

  if (education.length) {
    lines.push('EDUCATION')
    for (const edu of education) {
      const dateRange = `${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}`
      lines.push(`${edu.degree}${edu.field ? ` in ${edu.field}` : ''} -- ${edu.institution}${edu.location ? `, ${edu.location}` : ''} (${dateRange})`)
      if (edu.grade) lines.push(`Grade: ${edu.grade}`)
      for (const h of edu.highlights) {
        if (h.trim()) lines.push(`- ${h}`)
      }
      lines.push('')
    }
  }

  if (
    skills.technical.length ||
    skills.tools.length ||
    skills.soft.length ||
    skills.languages.length
  ) {
    lines.push('SKILLS')
    if (skills.technical.length) lines.push(`Technical: ${skills.technical.join(', ')}`)
    if (skills.tools.length) lines.push(`Tools: ${skills.tools.join(', ')}`)
    if (skills.soft.length) lines.push(`Soft Skills: ${skills.soft.join(', ')}`)
    if (skills.languages.length)
      lines.push(
        `Languages: ${skills.languages.map((l) => `${l.language} (${l.level})`).join(', ')}`
      )
    lines.push('')
  }

  if (projects.length) {
    lines.push('PROJECTS')
    for (const p of projects) {
      lines.push(`${p.name}${p.url ? ` -- ${p.url}` : ''}`)
      if (p.description) lines.push(p.description)
      if (p.tech.length) lines.push(`Technologies: ${p.tech.join(', ')}`)
      lines.push('')
    }
  }

  if (certifications.length) {
    lines.push('CERTIFICATIONS')
    for (const c of certifications) {
      lines.push(`${c.name} -- ${c.issuer}${c.date ? ` (${formatDate(c.date)})` : ''}`)
    }
    lines.push('')
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

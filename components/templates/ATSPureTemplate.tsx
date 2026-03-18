import { ResumeData } from '@/types/resume'
import { COUNTRY_CONFIG } from '@/lib/country-config'

interface TemplateProps {
  data: ResumeData
  watermark?: boolean
  forExport?: boolean
}

function formatDate(date: string): string {
  if (!date) return ''
  const [year, month] = date.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthName = months[parseInt(month) - 1] || ''
  return monthName ? `${monthName} ${year}` : year
}

export default function ATSPureTemplate({ data, watermark = false, forExport = false }: TemplateProps) {
  const { personal, experience, education, skills, projects, certifications, meta } = data
  const config = COUNTRY_CONFIG[meta.country]
  const transition = forExport ? '' : 'transition-all duration-150'

  return (
    <div
      className={transition}
      style={{
        width: '794px',
        minHeight: '1123px',
        backgroundColor: '#fff',
        fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
        fontSize: '11px',
        lineHeight: '1.4',
        color: '#000',
        padding: '40px 48px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{personal.firstName} {personal.lastName}</div>
        {personal.title && <div style={{ fontSize: '12px' }}>{personal.title}</div>}
        <div style={{ fontSize: '10px', marginTop: '4px' }}>
          {[personal.email, personal.phone, personal.location].filter(Boolean).join(' | ')}
        </div>
        {personal.linkedin && <div style={{ fontSize: '10px' }}>{personal.linkedin}</div>}
        {personal.github && <div style={{ fontSize: '10px' }}>{personal.github}</div>}
        {personal.website && <div style={{ fontSize: '10px' }}>{personal.website}</div>}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #000', margin: '0 0 12px 0' }} />

      {/* Summary */}
      {personal.summary && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', marginBottom: '6px' }}>{config.summaryLabel}</div>
          <div style={{ fontSize: '11px', lineHeight: '1.5' }}>{personal.summary}</div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', marginBottom: '6px' }}>{config.experienceLabel.toUpperCase()}</div>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '10px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '11px' }}>
                {exp.role}{exp.company ? ` -- ${exp.company}` : ''}{exp.location ? `, ${exp.location}` : ''}
              </div>
              <div style={{ fontSize: '10px', marginBottom: '4px' }}>
                {formatDate(exp.startDate)}{exp.startDate ? ' - ' : ''}{exp.current ? 'Present' : formatDate(exp.endDate)}
              </div>
              {exp.bullets.map((b, bi) => b && (
                <div key={bi} style={{ fontSize: '11px', lineHeight: '1.4', marginBottom: '2px' }}>• {b}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', marginBottom: '6px' }}>EDUCATION</div>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '8px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '11px' }}>
                {edu.degree}{edu.field ? ` in ${edu.field}` : ''}{edu.institution ? ` -- ${edu.institution}` : ''}{edu.location ? `, ${edu.location}` : ''}
              </div>
              <div style={{ fontSize: '10px' }}>
                {formatDate(edu.startDate)}{edu.startDate ? ' - ' : ''}{formatDate(edu.endDate)}{edu.grade ? ` | Grade: ${edu.grade}` : ''}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills.technical.length > 0 || skills.tools.length > 0 || skills.soft.length > 0) && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', marginBottom: '6px' }}>SKILLS</div>
          {skills.technical.length > 0 && <div style={{ fontSize: '11px', marginBottom: '3px' }}>Technical: {skills.technical.join(', ')}</div>}
          {skills.tools.length > 0 && <div style={{ fontSize: '11px', marginBottom: '3px' }}>Tools: {skills.tools.join(', ')}</div>}
          {skills.soft.length > 0 && <div style={{ fontSize: '11px', marginBottom: '3px' }}>Soft Skills: {skills.soft.join(', ')}</div>}
          {skills.languages.length > 0 && (
            <div style={{ fontSize: '11px', marginBottom: '3px' }}>
              Languages: {skills.languages.map((l) => `${l.language} (${l.level})`).join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', marginBottom: '6px' }}>PROJECTS</div>
          {projects.map((p) => (
            <div key={p.id} style={{ marginBottom: '8px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '11px' }}>{p.name}{p.url ? ` -- ${p.url}` : ''}</div>
              {p.description && <div style={{ fontSize: '11px' }}>{p.description}</div>}
              {p.tech.length > 0 && <div style={{ fontSize: '10px' }}>Tech: {p.tech.join(', ')}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '11px', marginBottom: '6px' }}>CERTIFICATIONS</div>
          {certifications.map((c) => (
            <div key={c.id} style={{ fontSize: '11px', marginBottom: '3px' }}>
              {c.name}{c.issuer ? ` -- ${c.issuer}` : ''}{c.date ? ` (${formatDate(c.date)})` : ''}
            </div>
          ))}
        </div>
      )}

      {watermark && (
        <div style={{ position: 'absolute', bottom: '12px', right: '48px', fontSize: '8px', color: '#ccc', fontFamily: 'Arial, sans-serif' }}>
          Built with ResumeBoard
        </div>
      )}
    </div>
  )
}

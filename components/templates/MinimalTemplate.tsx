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

export default function MinimalTemplate({ data, watermark = false, forExport = false }: TemplateProps) {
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
        fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
        fontSize: '11px',
        lineHeight: '1.6',
        color: '#1a1a1a',
        padding: '64px 72px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* Name */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '500', margin: '0 0 6px 0', color: '#1a1a1a', letterSpacing: '-0.02em', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
          {personal.firstName} {personal.lastName}
        </h1>
        {personal.title && <p style={{ fontSize: '13px', color: '#666', margin: '0 0 10px 0', fontWeight: '400' }}>{personal.title}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0', fontSize: '10px', color: '#888' }}>
          {[personal.email, personal.phone, personal.location, personal.linkedin, personal.github, personal.website].filter(Boolean).map((item, i, arr) => (
            <span key={i}>
              {item}{i < arr.length - 1 && <span style={{ margin: '0 8px', color: '#ccc' }}>·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Summary */}
      {personal.summary && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 10px 0', color: '#888' }}>
            {config.summaryLabel}
          </h2>
          <p style={{ margin: '0', fontSize: '11.5px', lineHeight: '1.7', color: '#333', maxWidth: '580px' }}>{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 16px 0', color: '#888' }}>
            {config.experienceLabel}
          </h2>
          {experience.map((exp, i) => (
            <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '0 24px', marginBottom: i < experience.length - 1 ? '18px' : '0' }}>
              <div style={{ fontSize: '10px', color: '#999', paddingTop: '1px', lineHeight: '1.4' }}>
                <div>{formatDate(exp.startDate)}</div>
                <div>{exp.current ? 'Present' : formatDate(exp.endDate)}</div>
                {exp.location && <div style={{ marginTop: '4px', color: '#bbb' }}>{exp.location}</div>}
              </div>
              <div>
                <div>
                  <span style={{ fontWeight: '600', fontSize: '12px' }}>{exp.role}</span>
                  {exp.company && <span style={{ fontSize: '11px', color: '#555' }}> — {exp.company}</span>}
                </div>
                {exp.bullets.length > 0 && (
                  <ul style={{ margin: '6px 0 0 0', paddingLeft: '14px' }}>
                    {exp.bullets.map((b, bi) => b && (
                      <li key={bi} style={{ fontSize: '11px', color: '#333', lineHeight: '1.5', marginBottom: '2px' }}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 16px 0', color: '#888' }}>
            Education
          </h2>
          {education.map((edu, i) => (
            <div key={edu.id} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '0 24px', marginBottom: i < education.length - 1 ? '12px' : '0' }}>
              <div style={{ fontSize: '10px', color: '#999', paddingTop: '1px' }}>
                <div>{formatDate(edu.startDate)}</div>
                <div>{formatDate(edu.endDate)}</div>
              </div>
              <div>
                <div style={{ fontWeight: '600', fontSize: '12px' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</div>
                <div style={{ fontSize: '11px', color: '#555' }}>{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                {edu.grade && <div style={{ fontSize: '10px', color: '#888' }}>{edu.grade}</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills.technical.length > 0 || skills.tools.length > 0 || skills.soft.length > 0 || skills.languages.length > 0) && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 12px 0', color: '#888' }}>
            Skills
          </h2>
          <div style={{ display: 'grid', gap: '5px' }}>
            {skills.technical.length > 0 && (
              <div style={{ fontSize: '11px', display: 'flex', gap: '12px' }}>
                <span style={{ color: '#999', minWidth: '80px', fontWeight: '500', fontSize: '10px' }}>Technical</span>
                <span style={{ color: '#333' }}>{skills.technical.join(' · ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div style={{ fontSize: '11px', display: 'flex', gap: '12px' }}>
                <span style={{ color: '#999', minWidth: '80px', fontWeight: '500', fontSize: '10px' }}>Tools</span>
                <span style={{ color: '#333' }}>{skills.tools.join(' · ')}</span>
              </div>
            )}
            {skills.soft.length > 0 && (
              <div style={{ fontSize: '11px', display: 'flex', gap: '12px' }}>
                <span style={{ color: '#999', minWidth: '80px', fontWeight: '500', fontSize: '10px' }}>Soft</span>
                <span style={{ color: '#333' }}>{skills.soft.join(' · ')}</span>
              </div>
            )}
            {skills.languages.length > 0 && (
              <div style={{ fontSize: '11px', display: 'flex', gap: '12px' }}>
                <span style={{ color: '#999', minWidth: '80px', fontWeight: '500', fontSize: '10px' }}>Languages</span>
                <span style={{ color: '#333' }}>{skills.languages.map((l) => `${l.language} (${l.level})`).join(' · ')}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 16px 0', color: '#888' }}>
            Projects
          </h2>
          {projects.map((p, i) => (
            <div key={p.id} style={{ marginBottom: i < projects.length - 1 ? '10px' : '0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '600', fontSize: '11px' }}>{p.name}</span>
                {p.url && <span style={{ fontSize: '10px', color: '#aaa' }}>{p.url}</span>}
              </div>
              {p.description && <p style={{ margin: '3px 0 0 0', fontSize: '11px', color: '#555', lineHeight: '1.5' }}>{p.description}</p>}
              {p.tech.length > 0 && <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: '#999' }}>{p.tech.join(' · ')}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 12px 0', color: '#888' }}>
            Certifications
          </h2>
          {certifications.map((c, i) => (
            <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: i < certifications.length - 1 ? '4px' : '0', fontSize: '11px' }}>
              <span>{c.name}{c.issuer && <span style={{ color: '#888' }}> — {c.issuer}</span>}</span>
              {c.date && <span style={{ color: '#aaa', fontSize: '10px' }}>{formatDate(c.date)}</span>}
            </div>
          ))}
        </div>
      )}

      {watermark && (
        <div style={{ position: 'absolute', bottom: '16px', right: '72px', fontSize: '8px', color: '#ddd', fontFamily: 'Arial, sans-serif' }}>
          Built with ResumeBoard
        </div>
      )}
    </div>
  )
}

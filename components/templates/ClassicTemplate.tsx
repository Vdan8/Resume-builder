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

export default function ClassicTemplate({ data, watermark = false, forExport = false }: TemplateProps) {
  const { personal, experience, education, skills, projects, certifications, referees, meta } = data
  const config = COUNTRY_CONFIG[meta.country]
  const transition = forExport ? '' : 'transition-all duration-150'

  return (
    <div
      className={`bg-white ${transition}`}
      style={{
        width: '794px',
        minHeight: '1123px',
        fontFamily: '"EB Garamond", "Georgia", serif',
        fontSize: '11px',
        lineHeight: '1.5',
        color: '#1a1a1a',
        padding: '48px 56px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '28px', fontWeight: '600', margin: '0 0 4px 0', color: '#1a1a1a', lineHeight: '1.2' }}>
            {personal.firstName} {personal.lastName}
          </h1>
          {personal.title && (
            <p style={{ fontSize: '13px', color: '#555', margin: '0', fontStyle: 'italic' }}>{personal.title}</p>
          )}
        </div>
        <div style={{ textAlign: 'right', fontSize: '10px', color: '#444', lineHeight: '1.8' }}>
          {personal.email && <div>{personal.email}</div>}
          {personal.phone && <div>{personal.phone}</div>}
          {personal.location && <div>{personal.location}</div>}
          {personal.linkedin && <div>{personal.linkedin}</div>}
          {personal.github && <div>{personal.github}</div>}
          {personal.website && <div>{personal.website}</div>}
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1.5px solid #1a1a1a', margin: '0 0 16px 0' }} />

      {/* Summary */}
      {personal.summary && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            {config.summaryLabel}
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 8px 0' }} />
          <p style={{ margin: '0', fontSize: '11px', lineHeight: '1.6', color: '#333' }}>{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            {config.experienceLabel}
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 10px 0' }} />
          {experience.map((exp, i) => (
            <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? '14px' : '0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <span style={{ fontWeight: '700', fontSize: '12px' }}>{exp.role}</span>
                  {exp.company && <span style={{ fontSize: '11px', color: '#555' }}> — {exp.company}</span>}
                  {exp.location && <span style={{ fontSize: '10px', color: '#777' }}>, {exp.location}</span>}
                </div>
                <div style={{ fontSize: '10px', color: '#666', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  {formatDate(exp.startDate)}{exp.startDate && ' – '}{exp.current ? 'Present' : formatDate(exp.endDate)}
                </div>
              </div>
              {exp.bullets.length > 0 && (
                <ul style={{ margin: '5px 0 0 0', paddingLeft: '14px' }}>
                  {exp.bullets.map((b, bi) => b && (
                    <li key={bi} style={{ fontSize: '11px', color: '#333', lineHeight: '1.5', marginBottom: '2px' }}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            Education
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 10px 0' }} />
          {education.map((edu, i) => (
            <div key={edu.id} style={{ marginBottom: i < education.length - 1 ? '10px' : '0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <span style={{ fontWeight: '700', fontSize: '12px' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</span>
                  {edu.institution && <span style={{ fontSize: '11px', color: '#555' }}> — {edu.institution}</span>}
                  {edu.location && <span style={{ fontSize: '10px', color: '#777' }}>, {edu.location}</span>}
                </div>
                <div style={{ fontSize: '10px', color: '#666', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                  {formatDate(edu.startDate)}{edu.startDate && ' – '}{formatDate(edu.endDate)}
                </div>
              </div>
              {edu.grade && <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: '#666' }}>Grade: {edu.grade}</p>}
              {edu.highlights.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '14px' }}>
                  {edu.highlights.map((h, hi) => h && (
                    <li key={hi} style={{ fontSize: '10px', color: '#555', lineHeight: '1.4' }}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills.technical.length > 0 || skills.tools.length > 0 || skills.soft.length > 0 || skills.languages.length > 0) && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            Skills
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 8px 0' }} />
          <div style={{ display: 'grid', gap: '4px' }}>
            {skills.technical.length > 0 && (
              <div style={{ fontSize: '11px' }}>
                <span style={{ fontWeight: '700' }}>Technical: </span>
                <span style={{ color: '#333' }}>{skills.technical.join(', ')}</span>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div style={{ fontSize: '11px' }}>
                <span style={{ fontWeight: '700' }}>Tools: </span>
                <span style={{ color: '#333' }}>{skills.tools.join(', ')}</span>
              </div>
            )}
            {skills.soft.length > 0 && (
              <div style={{ fontSize: '11px' }}>
                <span style={{ fontWeight: '700' }}>Soft Skills: </span>
                <span style={{ color: '#333' }}>{skills.soft.join(', ')}</span>
              </div>
            )}
            {skills.languages.length > 0 && (
              <div style={{ fontSize: '11px' }}>
                <span style={{ fontWeight: '700' }}>Languages: </span>
                <span style={{ color: '#333' }}>{skills.languages.map((l) => `${l.language} (${l.level})`).join(', ')}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            Projects
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 8px 0' }} />
          {projects.map((p, i) => (
            <div key={p.id} style={{ marginBottom: i < projects.length - 1 ? '10px' : '0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '700', fontSize: '12px' }}>{p.name}</span>
                {p.url && <span style={{ fontSize: '10px', color: '#666' }}>{p.url}</span>}
              </div>
              {p.description && <p style={{ margin: '3px 0 0 0', fontSize: '11px', color: '#333' }}>{p.description}</p>}
              {p.tech.length > 0 && <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: '#666' }}>{p.tech.join(' · ')}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            Certifications
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 8px 0' }} />
          {certifications.map((c, i) => (
            <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: i < certifications.length - 1 ? '5px' : '0' }}>
              <div>
                <span style={{ fontWeight: '600', fontSize: '11px' }}>{c.name}</span>
                {c.issuer && <span style={{ fontSize: '11px', color: '#555' }}> — {c.issuer}</span>}
              </div>
              {c.date && <span style={{ fontSize: '10px', color: '#666' }}>{formatDate(c.date)}</span>}
            </div>
          ))}
        </div>
      )}

      {/* Referees (AU) */}
      {referees.length > 0 && config.showReferees && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px 0' }}>
            Referees
          </h2>
          <hr style={{ border: 'none', borderTop: '0.5px solid #ccc', margin: '0 0 8px 0' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {referees.map((r) => (
              <div key={r.id}>
                <div style={{ fontWeight: '700', fontSize: '11px' }}>{r.name}</div>
                <div style={{ fontSize: '10px', color: '#555' }}>{r.title}{r.company ? `, ${r.company}` : ''}</div>
                {r.email && <div style={{ fontSize: '10px', color: '#555' }}>{r.email}</div>}
                {r.phone && <div style={{ fontSize: '10px', color: '#555' }}>{r.phone}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Watermark */}
      {watermark && (
        <div style={{ position: 'absolute', bottom: '12px', right: '56px', fontSize: '8px', color: '#bbb', fontFamily: 'Arial, sans-serif' }}>
          Built with ResumeBoard
        </div>
      )}
    </div>
  )
}

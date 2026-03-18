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

export default function ExecutiveTemplate({ data, watermark = false, forExport = false }: TemplateProps) {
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
        fontFamily: '"Lato", "Helvetica Neue", Arial, sans-serif',
        fontSize: '11px',
        lineHeight: '1.5',
        color: '#1a1a1a',
        padding: '56px 64px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* Header — centered */}
      <div style={{ textAlign: 'center', marginBottom: '28px', borderBottom: '2px solid #1a1a1a', paddingBottom: '20px' }}>
        <h1 style={{
          fontFamily: '"Playfair Display", "Georgia", serif',
          fontSize: '32px',
          fontWeight: '700',
          margin: '0 0 4px 0',
          color: '#1a1a1a',
          letterSpacing: '0.02em',
          lineHeight: '1.2',
        }}>
          {personal.firstName} {personal.lastName}
        </h1>
        {personal.title && (
          <p style={{
            fontSize: '12px',
            color: '#555',
            margin: '6px 0 0 0',
            fontVariant: 'small-caps',
            letterSpacing: '0.12em',
            fontWeight: '600',
          }}>
            {personal.title}
          </p>
        )}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0', marginTop: '12px', fontSize: '10px', color: '#666' }}>
          {[personal.email, personal.phone, personal.location, personal.linkedin, personal.github].filter(Boolean).map((item, i, arr) => (
            <span key={i}>
              {item}{i < arr.length - 1 && <span style={{ margin: '0 10px', color: '#ccc' }}>|</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Summary */}
      {personal.summary && (
        <div style={{ marginBottom: '24px', textAlign: 'center' }}>
          <p style={{ margin: '0 auto', fontSize: '11.5px', lineHeight: '1.7', color: '#444', maxWidth: '560px', fontStyle: 'italic' }}>
            {personal.summary}
          </p>
        </div>
      )}

      {/* Two-column layout for experience */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 32px' }}>
        {/* Left column */}
        <div>
          {experience.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{
                fontFamily: '"Playfair Display", "Georgia", serif',
                fontSize: '14px',
                fontWeight: '700',
                margin: '0 0 4px 0',
                color: '#1a1a1a',
                borderBottom: '1px solid #ddd',
                paddingBottom: '4px',
              }}>
                {config.experienceLabel}
              </h2>
              {experience.map((exp, i) => (
                <div key={exp.id} style={{ marginTop: '12px', marginBottom: i < experience.length - 1 ? '4px' : '0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontWeight: '700', fontSize: '11.5px' }}>{exp.role}</span>
                    <span style={{ fontSize: '9px', color: '#888', whiteSpace: 'nowrap', marginLeft: '6px' }}>
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div style={{ fontSize: '10px', color: '#666', marginBottom: '4px' }}>{exp.company}{exp.location ? `, ${exp.location}` : ''}</div>
                  {exp.bullets.length > 0 && (
                    <ul style={{ margin: '4px 0 0 0', paddingLeft: '13px' }}>
                      {exp.bullets.map((b, bi) => b && (
                        <li key={bi} style={{ fontSize: '10.5px', color: '#333', lineHeight: '1.5', marginBottom: '2px' }}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div>
          {education.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{
                fontFamily: '"Playfair Display", "Georgia", serif',
                fontSize: '14px',
                fontWeight: '700',
                margin: '0 0 4px 0',
                color: '#1a1a1a',
                borderBottom: '1px solid #ddd',
                paddingBottom: '4px',
              }}>
                Education
              </h2>
              {education.map((edu, i) => (
                <div key={edu.id} style={{ marginTop: '12px', marginBottom: i < education.length - 1 ? '4px' : '0' }}>
                  <div style={{ fontWeight: '700', fontSize: '11.5px' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</div>
                  <div style={{ fontSize: '10.5px', color: '#555' }}>{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                  <div style={{ fontSize: '9px', color: '#888' }}>
                    {formatDate(edu.startDate)} – {formatDate(edu.endDate)}{edu.grade ? ` · ${edu.grade}` : ''}
                  </div>
                </div>
              ))}
            </div>
          )}

          {(skills.technical.length > 0 || skills.tools.length > 0) && (
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{
                fontFamily: '"Playfair Display", "Georgia", serif',
                fontSize: '14px',
                fontWeight: '700',
                margin: '0 0 10px 0',
                color: '#1a1a1a',
                borderBottom: '1px solid #ddd',
                paddingBottom: '4px',
              }}>
                Skills & Expertise
              </h2>
              {skills.technical.length > 0 && (
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '4px' }}>Technical</div>
                  <div style={{ fontSize: '10.5px', color: '#333', lineHeight: '1.6' }}>{skills.technical.join(', ')}</div>
                </div>
              )}
              {skills.tools.length > 0 && (
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '4px' }}>Tools</div>
                  <div style={{ fontSize: '10.5px', color: '#333', lineHeight: '1.6' }}>{skills.tools.join(', ')}</div>
                </div>
              )}
              {skills.languages.length > 0 && (
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '4px' }}>Languages</div>
                  <div style={{ fontSize: '10.5px', color: '#333', lineHeight: '1.6' }}>{skills.languages.map((l) => `${l.language} (${l.level})`).join(', ')}</div>
                </div>
              )}
            </div>
          )}

          {certifications.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{
                fontFamily: '"Playfair Display", "Georgia", serif',
                fontSize: '14px',
                fontWeight: '700',
                margin: '0 0 10px 0',
                color: '#1a1a1a',
                borderBottom: '1px solid #ddd',
                paddingBottom: '4px',
              }}>
                Certifications
              </h2>
              {certifications.map((c, i) => (
                <div key={c.id} style={{ marginBottom: i < certifications.length - 1 ? '6px' : '0' }}>
                  <div style={{ fontWeight: '600', fontSize: '10.5px' }}>{c.name}</div>
                  <div style={{ fontSize: '10px', color: '#777' }}>{c.issuer}{c.date ? ` · ${formatDate(c.date)}` : ''}</div>
                </div>
              ))}
            </div>
          )}

          {projects.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{
                fontFamily: '"Playfair Display", "Georgia", serif',
                fontSize: '14px',
                fontWeight: '700',
                margin: '0 0 10px 0',
                color: '#1a1a1a',
                borderBottom: '1px solid #ddd',
                paddingBottom: '4px',
              }}>
                Notable Projects
              </h2>
              {projects.map((p, i) => (
                <div key={p.id} style={{ marginBottom: i < projects.length - 1 ? '8px' : '0' }}>
                  <div style={{ fontWeight: '600', fontSize: '10.5px' }}>{p.name}</div>
                  {p.description && <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: '#555', lineHeight: '1.4' }}>{p.description}</p>}
                  {p.tech.length > 0 && <p style={{ margin: '2px 0 0 0', fontSize: '9px', color: '#999' }}>{p.tech.join(' · ')}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {watermark && (
        <div style={{ position: 'absolute', bottom: '14px', right: '64px', fontSize: '8px', color: '#ddd', fontFamily: 'Arial, sans-serif' }}>
          Built with ResumeBoard
        </div>
      )}
    </div>
  )
}

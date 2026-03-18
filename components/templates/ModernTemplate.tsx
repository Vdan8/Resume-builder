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

export default function ModernTemplate({ data, watermark = false, forExport = false }: TemplateProps) {
  const { personal, experience, education, skills, projects, certifications, referees, meta } = data
  const config = COUNTRY_CONFIG[meta.country]
  const transition = forExport ? '' : 'transition-all duration-150'
  const showPhoto = config.showPhoto && personal.photo

  return (
    <div
      className={transition}
      style={{
        width: '794px',
        minHeight: '1123px',
        display: 'flex',
        fontFamily: '"DM Sans", sans-serif',
        fontSize: '11px',
        lineHeight: '1.5',
        color: '#1a1a1a',
        boxSizing: 'border-box',
        position: 'relative',
        backgroundColor: '#fff',
      }}
    >
      {/* Sidebar */}
      <div style={{ width: '220px', flexShrink: 0, backgroundColor: 'rgba(26,26,26,0.04)', padding: '40px 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Photo */}
        {showPhoto && (
          <div style={{ textAlign: 'center', marginBottom: '4px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={personal.photo} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(26,26,26,0.15)' }} />
          </div>
        )}

        {/* Name (sidebar for mobile-ish feel) */}
        <div>
          <h1 style={{ fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif', fontSize: '18px', fontWeight: '700', margin: '0 0 2px 0', color: '#1a1a1a', lineHeight: '1.2' }}>
            {personal.firstName}<br />{personal.lastName}
          </h1>
          {personal.title && <p style={{ fontSize: '10px', color: '#555', margin: '4px 0 0 0', fontWeight: '500' }}>{personal.title}</p>}
        </div>

        {/* Contact */}
        <div>
          <h3 style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#888', margin: '0 0 8px 0' }}>Contact</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '10px', color: '#333' }}>
            {personal.email && <span style={{ wordBreak: 'break-all' }}>{personal.email}</span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.location && <span>{personal.location}</span>}
            {personal.linkedin && <span style={{ wordBreak: 'break-all' }}>{personal.linkedin}</span>}
            {personal.github && <span>{personal.github}</span>}
            {personal.website && <span style={{ wordBreak: 'break-all' }}>{personal.website}</span>}
          </div>
        </div>

        {/* Skills */}
        {skills.technical.length > 0 && (
          <div>
            <h3 style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#888', margin: '0 0 8px 0' }}>Technical Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {skills.technical.map((s) => (
                <span key={s} style={{ fontSize: '9px', backgroundColor: 'rgba(26,26,26,0.08)', padding: '2px 6px', borderRadius: '3px', color: '#333' }}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {skills.tools.length > 0 && (
          <div>
            <h3 style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#888', margin: '0 0 8px 0' }}>Tools</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {skills.tools.map((s) => (
                <span key={s} style={{ fontSize: '9px', backgroundColor: 'rgba(26,26,26,0.08)', padding: '2px 6px', borderRadius: '3px', color: '#333' }}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {skills.languages.length > 0 && (
          <div>
            <h3 style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#888', margin: '0 0 8px 0' }}>Languages</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {skills.languages.map((l) => (
                <div key={l.language} style={{ fontSize: '10px' }}>
                  <span style={{ fontWeight: '600' }}>{l.language}</span>
                  <span style={{ color: '#777' }}> — {l.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills.soft.length > 0 && (
          <div>
            <h3 style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#888', margin: '0 0 8px 0' }}>Soft Skills</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {skills.soft.map((s) => (
                <span key={s} style={{ fontSize: '10px', color: '#444' }}>• {s}</span>
              ))}
            </div>
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <h3 style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#888', margin: '0 0 8px 0' }}>Certifications</h3>
            {certifications.map((c) => (
              <div key={c.id} style={{ marginBottom: '6px', fontSize: '10px' }}>
                <div style={{ fontWeight: '600' }}>{c.name}</div>
                <div style={{ color: '#666' }}>{c.issuer}{c.date ? ` · ${formatDate(c.date)}` : ''}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '40px 40px 40px 32px' }}>
        {/* Summary */}
        {personal.summary && (
          <div style={{ marginBottom: '22px' }}>
            <h2 style={{ fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 8px 0', color: '#1a1a1a' }}>
              {config.summaryLabel}
            </h2>
            <div style={{ height: '2px', backgroundColor: '#1a1a1a', marginBottom: '8px', width: '32px' }} />
            <p style={{ margin: '0', fontSize: '11px', lineHeight: '1.6', color: '#333' }}>{personal.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div style={{ marginBottom: '22px' }}>
            <h2 style={{ fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 8px 0', color: '#1a1a1a' }}>
              {config.experienceLabel}
            </h2>
            <div style={{ height: '2px', backgroundColor: '#1a1a1a', marginBottom: '12px', width: '32px' }} />
            {experience.map((exp, i) => (
              <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? '16px' : '0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <span style={{ fontWeight: '700', fontSize: '12px', fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif' }}>{exp.role}</span>
                    {exp.company && <span style={{ fontSize: '11px', color: '#555' }}> · {exp.company}</span>}
                  </div>
                  <span style={{ fontSize: '10px', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                    {formatDate(exp.startDate)}{exp.startDate && ' – '}{exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.location && <div style={{ fontSize: '10px', color: '#888', marginTop: '1px' }}>{exp.location}</div>}
                {exp.bullets.length > 0 && (
                  <ul style={{ margin: '6px 0 0 0', paddingLeft: '14px' }}>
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
          <div style={{ marginBottom: '22px' }}>
            <h2 style={{ fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 8px 0', color: '#1a1a1a' }}>
              Education
            </h2>
            <div style={{ height: '2px', backgroundColor: '#1a1a1a', marginBottom: '12px', width: '32px' }} />
            {education.map((edu, i) => (
              <div key={edu.id} style={{ marginBottom: i < education.length - 1 ? '12px' : '0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontWeight: '700', fontSize: '12px' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</span>
                  <span style={{ fontSize: '10px', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                    {formatDate(edu.startDate)}{edu.startDate && ' – '}{formatDate(edu.endDate)}
                  </span>
                </div>
                <div style={{ fontSize: '11px', color: '#555' }}>{edu.institution}{edu.location ? `, ${edu.location}` : ''}</div>
                {edu.grade && <div style={{ fontSize: '10px', color: '#777' }}>{edu.grade}</div>}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div style={{ marginBottom: '22px' }}>
            <h2 style={{ fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 8px 0', color: '#1a1a1a' }}>
              Projects
            </h2>
            <div style={{ height: '2px', backgroundColor: '#1a1a1a', marginBottom: '12px', width: '32px' }} />
            {projects.map((p, i) => (
              <div key={p.id} style={{ marginBottom: i < projects.length - 1 ? '10px' : '0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontWeight: '700', fontSize: '11px' }}>{p.name}</span>
                  {p.url && <span style={{ fontSize: '10px', color: '#777' }}>{p.url}</span>}
                </div>
                {p.description && <p style={{ margin: '3px 0 0 0', fontSize: '11px', color: '#444' }}>{p.description}</p>}
                {p.tech.length > 0 && <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: '#888' }}>{p.tech.join(' · ')}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Referees (AU) */}
        {referees.length > 0 && config.showReferees && (
          <div style={{ marginBottom: '22px' }}>
            <h2 style={{ fontFamily: '"Bricolage Grotesque", "DM Sans", sans-serif', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 8px 0', color: '#1a1a1a' }}>
              Referees
            </h2>
            <div style={{ height: '2px', backgroundColor: '#1a1a1a', marginBottom: '12px', width: '32px' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {referees.map((r) => (
                <div key={r.id}>
                  <div style={{ fontWeight: '700', fontSize: '11px' }}>{r.name}</div>
                  <div style={{ fontSize: '10px', color: '#555' }}>{r.title}{r.company ? `, ${r.company}` : ''}</div>
                  {r.email && <div style={{ fontSize: '10px', color: '#666' }}>{r.email}</div>}
                  {r.phone && <div style={{ fontSize: '10px', color: '#666' }}>{r.phone}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Watermark */}
      {watermark && (
        <div style={{ position: 'absolute', bottom: '12px', right: '40px', fontSize: '8px', color: '#bbb', fontFamily: 'Arial, sans-serif' }}>
          Built with ResumeBoard
        </div>
      )}
    </div>
  )
}

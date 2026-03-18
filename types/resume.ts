export type TemplateId = 'classic' | 'modern' | 'minimal' | 'executive' | 'ats-pure'
export type CountryCode = 'US' | 'UK' | 'CA' | 'AU' | 'EU'
export type SponsorshipConfidence = 'explicit' | 'inferred'

export interface ResumeData {
  meta: {
    id: string
    title: string
    template: TemplateId
    country: CountryCode
    lastUpdated: string
    isPublic: boolean
    slug: string
  }
  personal: {
    firstName: string
    lastName: string
    title: string
    email: string
    phone: string
    location: string
    linkedin: string
    github: string
    website: string
    photo?: string
    summary: string
  }
  experience: ExperienceItem[]
  education: EducationItem[]
  skills: {
    technical: string[]
    soft: string[]
    languages: LanguageItem[]
    tools: string[]
  }
  projects: ProjectItem[]
  certifications: CertificationItem[]
  referees: RefereeItem[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  bullets: string[]
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  field: string
  location: string
  startDate: string
  endDate: string
  grade: string
  highlights: string[]
}

export interface LanguageItem {
  language: string
  level: 'Native' | 'Fluent' | 'Professional' | 'Conversational' | 'Basic'
}

export interface ProjectItem {
  id: string
  name: string
  description: string
  url: string
  tech: string[]
}

export interface CertificationItem {
  id: string
  name: string
  issuer: string
  date: string
  url: string
}

export interface RefereeItem {
  id: string
  name: string
  title: string
  company: string
  email: string
  phone: string
}

export interface UserProfile {
  id: string
  email: string
  plan: 'free' | 'pro'
  createdAt: string
}

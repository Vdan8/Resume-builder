import { CountryCode, TemplateId } from '@/types/resume'

interface CountryConfig {
  label: string
  flag: string
  showPhoto: boolean
  showReferees: boolean
  recommendedTemplate: TemplateId
  maxPages: number
  tips: string[]
  summaryLabel: string
  experienceLabel: string
}

export const COUNTRY_CONFIG: Record<CountryCode, CountryConfig> = {
  US: {
    label: 'United States',
    flag: '🇺🇸',
    showPhoto: false,
    showReferees: false,
    recommendedTemplate: 'classic',
    maxPages: 1,
    tips: [
      'Keep it to 1 page for under 10 years experience',
      'Never include photo, DOB, or marital status',
      'Lead every bullet with a strong action verb',
      'Quantify achievements wherever possible',
    ],
    summaryLabel: 'Professional Summary',
    experienceLabel: 'Work Experience',
  },
  UK: {
    label: 'United Kingdom',
    flag: '🇬🇧',
    showPhoto: false,
    showReferees: false,
    recommendedTemplate: 'modern',
    maxPages: 2,
    tips: [
      '1-2 pages is standard — 2 for 5+ years experience',
      'Use "Personal Statement" not "Objective"',
      'Include right to work status if you have it',
      'Spell out dates — "March 2023" not "03/2023"',
    ],
    summaryLabel: 'Personal Statement',
    experienceLabel: 'Employment History',
  },
  CA: {
    label: 'Canada',
    flag: '🇨🇦',
    showPhoto: false,
    showReferees: false,
    recommendedTemplate: 'classic',
    maxPages: 2,
    tips: [
      'ATS optimization is critical — mirror keywords from job description',
      'Include your LinkedIn URL prominently',
      'Do not include SIN or immigration status',
      'Both English and French skills are valued',
    ],
    summaryLabel: 'Professional Summary',
    experienceLabel: 'Work Experience',
  },
  AU: {
    label: 'Australia',
    flag: '🇦🇺',
    showPhoto: false,
    showReferees: true,
    recommendedTemplate: 'modern',
    maxPages: 3,
    tips: [
      'Australian employers expect 2-3 pages',
      'Include 2-3 referees with full contact details',
      'Mention your visa status or work rights clearly',
      'Cover letter is still expected in AU',
    ],
    summaryLabel: 'Career Objective',
    experienceLabel: 'Employment History',
  },
  EU: {
    label: 'European Union',
    flag: '🇪🇺',
    showPhoto: true,
    showReferees: false,
    recommendedTemplate: 'executive',
    maxPages: 2,
    tips: [
      'Photo is standard in most EU countries',
      'Include nationality and date of birth (common in EU)',
      'Europass format is recognised across all EU states',
      'Language skills are highly valued — list all of them',
    ],
    summaryLabel: 'Personal Profile',
    experienceLabel: 'Professional Experience',
  },
}

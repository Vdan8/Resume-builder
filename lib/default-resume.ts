import { ResumeData } from '@/types/resume'
import { v4 as uuidv4 } from 'uuid'

export function createDefaultResume(): ResumeData {
  return {
    meta: {
      id: uuidv4(),
      title: 'My Resume',
      template: 'classic',
      country: 'US',
      lastUpdated: new Date().toISOString(),
      isPublic: false,
      slug: '',
    },
    personal: {
      firstName: '',
      lastName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      website: '',
      photo: undefined,
      summary: '',
    },
    experience: [],
    education: [],
    skills: {
      technical: [],
      soft: [],
      languages: [],
      tools: [],
    },
    projects: [],
    certifications: [],
    referees: [],
  }
}

export const defaultResume: ResumeData = createDefaultResume()

export const sampleResume: ResumeData = {
  meta: {
    id: 'sample',
    title: 'Sample Resume',
    template: 'classic',
    country: 'US',
    lastUpdated: new Date().toISOString(),
    isPublic: false,
    slug: 'sample',
  },
  personal: {
    firstName: 'Alex',
    lastName: 'Morgan',
    title: 'Senior Software Engineer',
    email: 'alex.morgan@email.com',
    phone: '+1 (555) 000-1234',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexmorgan',
    github: 'github.com/alexmorgan',
    website: 'alexmorgan.dev',
    summary:
      'Results-driven software engineer with 8+ years of experience building scalable web applications. Proven track record of leading cross-functional teams and delivering high-impact products used by millions of users worldwide.',
  },
  experience: [
    {
      id: uuidv4(),
      company: 'Stripe',
      role: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2022-01',
      endDate: '',
      current: true,
      bullets: [
        'Led development of payments infrastructure serving 50M+ transactions monthly, reducing latency by 40%',
        'Architected microservices migration reducing system downtime from 99.5% to 99.99% uptime',
        'Mentored team of 6 engineers, implementing code review processes that reduced bug rate by 35%',
      ],
    },
    {
      id: uuidv4(),
      company: 'Airbnb',
      role: 'Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2019-06',
      endDate: '2021-12',
      current: false,
      bullets: [
        'Built real-time booking system handling 100K concurrent users during peak travel seasons',
        'Improved search ranking algorithm, increasing booking conversion rate by 18%',
        'Reduced page load time by 60% through performance optimization and CDN implementation',
      ],
    },
  ],
  education: [
    {
      id: uuidv4(),
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2015-09',
      endDate: '2019-05',
      grade: '3.8 GPA',
      highlights: ['Dean\'s List', 'ACM Chapter President'],
    },
  ],
  skills: {
    technical: ['TypeScript', 'React', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'Redis'],
    soft: ['Leadership', 'Communication', 'Problem Solving', 'Mentoring'],
    languages: [
      { language: 'English', level: 'Native' },
      { language: 'Spanish', level: 'Professional' },
    ],
    tools: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform'],
  },
  projects: [
    {
      id: uuidv4(),
      name: 'OpenMetrics',
      description:
        'Open-source observability platform with 2K+ GitHub stars. Real-time metrics aggregation for distributed systems.',
      url: 'github.com/alexmorgan/openmetrics',
      tech: ['Go', 'Prometheus', 'Grafana', 'Docker'],
    },
  ],
  certifications: [
    {
      id: uuidv4(),
      name: 'AWS Solutions Architect Professional',
      issuer: 'Amazon Web Services',
      date: '2023-06',
      url: '',
    },
  ],
  referees: [],
}

import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import {
  ResumeData,
  ExperienceItem,
  EducationItem,
  LanguageItem,
  ProjectItem,
  CertificationItem,
  RefereeItem,
} from '@/types/resume'
import { defaultResume } from './default-resume'
import { v4 as uuidv4 } from 'uuid'

interface ResumeStore {
  resume: ResumeData
  isDirty: boolean
  isSaving: boolean
  lastSaved: Date | null
  activeSection: string
  previewScale: number
  setResume: (resume: ResumeData) => void
  updatePersonal: (field: keyof ResumeData['personal'], value: string) => void
  updateMeta: (field: keyof ResumeData['meta'], value: string | boolean) => void
  addExperience: () => void
  updateExperience: (id: string, field: keyof ExperienceItem, value: string | boolean | string[]) => void
  removeExperience: (id: string) => void
  reorderExperience: (items: ExperienceItem[]) => void
  addBullet: (experienceId: string) => void
  updateBullet: (experienceId: string, index: number, value: string) => void
  removeBullet: (experienceId: string, index: number) => void
  reorderBullets: (experienceId: string, bullets: string[]) => void
  addEducation: () => void
  updateEducation: (id: string, field: keyof EducationItem, value: string | string[]) => void
  removeEducation: (id: string) => void
  reorderEducation: (items: EducationItem[]) => void
  updateSkills: (category: keyof ResumeData['skills'], value: string[] | LanguageItem[]) => void
  addProject: () => void
  updateProject: (id: string, field: keyof ProjectItem, value: string | string[]) => void
  removeProject: (id: string) => void
  reorderProjects: (items: ProjectItem[]) => void
  addCertification: () => void
  updateCertification: (id: string, field: keyof CertificationItem, value: string) => void
  removeCertification: (id: string) => void
  addReferee: () => void
  updateReferee: (id: string, field: keyof RefereeItem, value: string) => void
  removeReferee: (id: string) => void
  setActiveSection: (section: string) => void
  setIsSaving: (saving: boolean) => void
  setLastSaved: (date: Date) => void
  setPreviewScale: (scale: number) => void
  markDirty: () => void
}

export const useResumeStore = create<ResumeStore>()(
  subscribeWithSelector((set) => ({
    resume: defaultResume,
    isDirty: false,
    isSaving: false,
    lastSaved: null,
    activeSection: 'personal',
    previewScale: 0.75,

    setResume: (resume) => set({ resume, isDirty: false }),

    markDirty: () => set({ isDirty: true }),

    updatePersonal: (field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          personal: { ...state.resume.personal, [field]: value },
        },
        isDirty: true,
      })),

    updateMeta: (field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          meta: { ...state.resume.meta, [field]: value },
        },
        isDirty: true,
      })),

    addExperience: () =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: [
            ...state.resume.experience,
            {
              id: uuidv4(),
              company: '',
              role: '',
              location: '',
              startDate: '',
              endDate: '',
              current: false,
              bullets: [''],
            },
          ],
        },
        isDirty: true,
      })),

    updateExperience: (id, field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((exp) =>
            exp.id === id ? { ...exp, [field]: value } : exp
          ),
        },
        isDirty: true,
      })),

    removeExperience: (id) =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: state.resume.experience.filter((exp) => exp.id !== id),
        },
        isDirty: true,
      })),

    reorderExperience: (items) =>
      set((state) => ({
        resume: { ...state.resume, experience: items },
        isDirty: true,
      })),

    addBullet: (experienceId) =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((exp) =>
            exp.id === experienceId
              ? { ...exp, bullets: [...exp.bullets, ''] }
              : exp
          ),
        },
        isDirty: true,
      })),

    updateBullet: (experienceId, index, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((exp) => {
            if (exp.id !== experienceId) return exp
            const bullets = [...exp.bullets]
            bullets[index] = value
            return { ...exp, bullets }
          }),
        },
        isDirty: true,
      })),

    removeBullet: (experienceId, index) =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((exp) => {
            if (exp.id !== experienceId) return exp
            const bullets = exp.bullets.filter((_, i) => i !== index)
            return { ...exp, bullets }
          }),
        },
        isDirty: true,
      })),

    reorderBullets: (experienceId, bullets) =>
      set((state) => ({
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((exp) =>
            exp.id === experienceId ? { ...exp, bullets } : exp
          ),
        },
        isDirty: true,
      })),

    addEducation: () =>
      set((state) => ({
        resume: {
          ...state.resume,
          education: [
            ...state.resume.education,
            {
              id: uuidv4(),
              institution: '',
              degree: '',
              field: '',
              location: '',
              startDate: '',
              endDate: '',
              grade: '',
              highlights: [],
            },
          ],
        },
        isDirty: true,
      })),

    updateEducation: (id, field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          education: state.resume.education.map((edu) =>
            edu.id === id ? { ...edu, [field]: value } : edu
          ),
        },
        isDirty: true,
      })),

    removeEducation: (id) =>
      set((state) => ({
        resume: {
          ...state.resume,
          education: state.resume.education.filter((edu) => edu.id !== id),
        },
        isDirty: true,
      })),

    reorderEducation: (items) =>
      set((state) => ({
        resume: { ...state.resume, education: items },
        isDirty: true,
      })),

    updateSkills: (category, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          skills: { ...state.resume.skills, [category]: value },
        },
        isDirty: true,
      })),

    addProject: () =>
      set((state) => ({
        resume: {
          ...state.resume,
          projects: [
            ...state.resume.projects,
            { id: uuidv4(), name: '', description: '', url: '', tech: [] },
          ],
        },
        isDirty: true,
      })),

    updateProject: (id, field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          projects: state.resume.projects.map((p) =>
            p.id === id ? { ...p, [field]: value } : p
          ),
        },
        isDirty: true,
      })),

    removeProject: (id) =>
      set((state) => ({
        resume: {
          ...state.resume,
          projects: state.resume.projects.filter((p) => p.id !== id),
        },
        isDirty: true,
      })),

    reorderProjects: (items) =>
      set((state) => ({
        resume: { ...state.resume, projects: items },
        isDirty: true,
      })),

    addCertification: () =>
      set((state) => ({
        resume: {
          ...state.resume,
          certifications: [
            ...state.resume.certifications,
            { id: uuidv4(), name: '', issuer: '', date: '', url: '' },
          ],
        },
        isDirty: true,
      })),

    updateCertification: (id, field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          certifications: state.resume.certifications.map((c) =>
            c.id === id ? { ...c, [field]: value } : c
          ),
        },
        isDirty: true,
      })),

    removeCertification: (id) =>
      set((state) => ({
        resume: {
          ...state.resume,
          certifications: state.resume.certifications.filter((c) => c.id !== id),
        },
        isDirty: true,
      })),

    addReferee: () =>
      set((state) => ({
        resume: {
          ...state.resume,
          referees: [
            ...state.resume.referees,
            { id: uuidv4(), name: '', title: '', company: '', email: '', phone: '' },
          ],
        },
        isDirty: true,
      })),

    updateReferee: (id, field, value) =>
      set((state) => ({
        resume: {
          ...state.resume,
          referees: state.resume.referees.map((r) =>
            r.id === id ? { ...r, [field]: value } : r
          ),
        },
        isDirty: true,
      })),

    removeReferee: (id) =>
      set((state) => ({
        resume: {
          ...state.resume,
          referees: state.resume.referees.filter((r) => r.id !== id),
        },
        isDirty: true,
      })),

    setActiveSection: (section) => set({ activeSection: section }),
    setIsSaving: (saving) => set({ isSaving: saving }),
    setLastSaved: (date) => set({ lastSaved: date }),
    setPreviewScale: (scale) => set({ previewScale: scale }),
  }))
)

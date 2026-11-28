export interface SectionMeta {
  id: string
  label: string
}

export const SECTIONS: SectionMeta[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Leadership' },
]

export const CONTACT_ID = 'contact'
export const NAV_OFFSET = 96

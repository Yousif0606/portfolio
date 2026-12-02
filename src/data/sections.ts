// Sections shown in the nav, in page order. Numbers come from position (01, 02, ...).
// Only list sections that are built. Planned order once they exist:
// About, Experience, Projects, Education, Honours, Contact.

export type Section = {
  id: string
  label: string
}

export const sections: Section[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'honours', label: 'Honours' },
  { id: 'contact', label: 'Contact' },
]

export function sectionNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

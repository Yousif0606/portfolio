// Education, newest first. The Education section reads from here.

export type Education = {
  id: string
  degree: string
  field: string
  school: string
  start: string
  // null means still enrolled and shows as "Present".
  end: string | null
  location: string
  summary: string
  // Optional: leave out when there's nothing to list.
  highlights?: string[]
}

export const education: Education[] = [
  {
    id: 'ualberta',
    degree: 'BSc',
    field: 'Computing Science and Artificial Intelligence',
    school: 'University of Alberta',
    start: 'Sep 2025',
    end: null,
    location: 'Edmonton, AB',
    summary: 'Expected graduation May 2028.',
    highlights: ['Relevant coursework: Data Structures & Algorithms, Software Engineering'],
  },
  {
    id: 'mru',
    degree: 'BSc',
    field: 'Data Science',
    school: 'Mount Royal University',
    start: 'Sep 2024',
    end: 'Apr 2025',
    location: 'Calgary, AB',
    summary: 'Transferred to the University of Alberta.',
  },
]

// Work experience, newest first. The Experience section reads from here.

export type Experience = {
  id: string
  title: string
  organization: string
  // Extra context shown after the organization, e.g. the program or parent group.
  organizationDetail?: string
  start: string
  // null means the role is current and shows as "Present".
  end: string | null
  location: string
  summary: string
  highlights: string[]
}

export const experience: Experience[] = [
  {
    id: 'clip-ai',
    title: 'Software Engineer',
    organization: 'Clip AI',
    organizationDetail: 'University of Alberta AI Society',
    start: 'Oct 2026',
    end: null,
    location: 'Edmonton, AB',
    summary:
      'Student team building Clip AI, a tool that turns long videos into short, publish-ready clips.',
    highlights: [
      'Building the Python backend with FastAPI, using Whisper to transcribe video audio into timestamped text',
      'Integrating a LangChain pipeline that scores transcript segments for viral potential and auto-cuts the top clips',
    ],
  },
  {
    id: 'crafthive',
    title: 'Technical Product Intern',
    organization: 'CraftHive',
    organizationDetail: 'Tech LiftOff, Mount Royal University',
    start: 'Oct 2024',
    end: 'Jun 2025',
    location: 'Calgary, AB',
    summary:
      "Selected for MRU's Tech LiftOff program as the only first-year student in that cohort.",
    highlights: [
      'Built and tested UI logic in JavaScript and React with structured UX/UI test cases on core pricing features',
      'Flagged behavior and data-display bugs and worked with the dev team through resolution',
      'Ran user research and flow analysis that informed the design of 3 core product features',
    ],
  },
]

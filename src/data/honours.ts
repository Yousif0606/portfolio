// Honours and awards. The Honours section reads from here.

export type Honour = {
  id: string
  // Shown in mono on the left. Use the most precise date you're sure of.
  date: string
  name: string
  // Who gave it. Leave out rather than guess.
  organisation?: string
  // Result or extra context, e.g. placing or terms.
  detail?: string
}

export const honours: Honour[] = [
  {
    id: 'acpc-2024',
    date: '2024',
    name: 'Alberta Collegiate Programming Contest 2024',
    detail: '12th of 66 · Division 1 (Python)',
  },
  {
    id: 'deans-honour-roll-mru',
    date: '2024–25',
    name: "Dean's Honour Roll",
    organisation: 'Mount Royal University',
    detail: 'Fall 2024 and Winter 2025',
  },
]

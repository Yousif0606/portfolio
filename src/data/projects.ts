// All projects. The first 3 with `featured: true` get large cards; the rest go in the smaller list (#10).

export type ProjectStatus = 'in-progress' | 'completed'

export type Project = {
  id: string
  title: string
  // Shown as the project's Type, e.g. "Full-stack web app".
  category: string
  // Extra context such as team size or course.
  context?: string
  status: ProjectStatus
  // Month the project was finished, shown after "Completed".
  completed?: string
  stack?: string[]
  description: string
  // Path under public/. Wide 16:10 screenshots (1600x1000) fill the frame.
  image?: string
  // 'contain' shows a tall image (e.g. a phone screen) whole and centered in the 16:10 frame instead of cropping it.
  imageFit?: 'cover' | 'contain'
  featured: boolean
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'football-insights',
    title: 'Football Insights',
    category: 'Full-stack web app',
    status: 'in-progress',
    stack: ['React', 'TypeScript', 'Python (FastAPI)', 'PostgreSQL'],
    description:
      'Full-stack app that pulls live match and team data from a football API, cached in PostgreSQL to keep the frontend fast. Typed REST endpoints serve team and player comparison views and season-form charts. Adding a stats-based team ranking layer, with match outcome prediction next.',
    image: '/projects/football-insights.png',
    featured: true,
  },
  {
    id: 'campsite-reservation',
    title: 'Campsite Reservation App',
    category: 'Android app',
    context: 'Team of 6 · CMPUT 301',
    status: 'completed',
    completed: 'Dec 2026',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'JUnit'],
    description:
      "Built real-time chat between campers and campsite owners (one private chat per booking), owner notifications for lottery waitlists with duplicate-send protection, and QR codes that deep-link into a campsite using ZXing. MVVM with unit-tested ViewModels and repositories. Reviewed teammates' PRs and caught a crash bug before merge.",
    image: '/projects/campsite-reservation.png',
    imageFit: 'contain',
    featured: true,
    github: 'https://github.com/cmput301-gambit/Gambit-events',
  },
  {
    id: 'static-site-generator',
    title: 'Static Site Generator',
    category: 'Python tool',
    status: 'completed',
    completed: 'Jul 2026',
    stack: ['Python', 'unittest'],
    description:
      'Markdown-to-HTML generator with a recursive-descent parser that builds a nested node tree in a single linear pass. Unit-tested including malformed input.',
    image: '/projects/static-site-generator.png',
    featured: true,
    github: 'https://github.com/Yousif0606/Static-Blog',
  },
  // Not featured: shown in the compact list under the cards. Add more here; no component changes needed.
  {
    id: 'lifts-tracker',
    title: 'Lifts-Tracker',
    category: 'Python CLI tool',
    status: 'completed',
    completed: 'Aug 2026',
    stack: ['Python', 'unittest'],
    description:
      'Tracks progressive overload: log weight, reps and sets per day of a workout split, see % progress from your starting weight. Saves to JSON between runs, unit tested.',
    featured: false,
    github: 'https://github.com/Yousif0606/Lifts-Tracker',
  },
  {
    id: 'godot-coin-platformer',
    title: 'Godot Coin Platformer',
    category: 'Game',
    context: 'GDDC Game Development Workshop',
    status: 'completed',
    completed: 'Sep 2024',
    stack: ['Godot'],
    description: 'Platformer where you collect every coin to win, with desktop and mobile controls.',
    featured: false,
    github: 'https://github.com/Yousif0606/Godot-Work-shop',
  },
]

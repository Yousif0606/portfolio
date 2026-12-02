# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Tech recruiters and hiring managers screening a student software developer
for roles. They skim quickly, decide in seconds whether to look closer, and
the main thing they do next is open the resume or get in touch.

## Product Purpose
A personal portfolio that gets the owner interviews. It shows real
experience and projects, makes the resume easy to reach, and lets a
recruiter make contact without leaving the page. Success means a recruiter
opens the resume or sends a message.

## Positioning
Detail-obsessed builder who ships projects that matter.

## Operating Context
A single page with numbered sections: About, Experience, Projects,
Education, Honours, Contact. Visitors arrive from LinkedIn, GitHub, or a job
application link, often on mobile.

## Capabilities and Constraints
- Content lives in data files (`src/data/*.ts`), never hardcoded in components.
- Projects have a `featured` flag: the top 3 featured get large showcase
  cards and the rest go in a smaller list. GitHub and Live Demo links appear
  only when they exist.
- Experience is a keyboard-accessible accordion.
- The contact form posts to Formspree; there is no backend or database.
- Future entries are planned but not built yet: a "Freelance site creator"
  experience with its own page, and a startup.

## Brand Commitments
The editorial / neo-brutalist look in issue #4 (warm off-white, black text,
thin dividers, one orange-red accent, huge uppercase display type, mono
labels, offset-shadow buttons) is a starting preference, not a binding
commitment. Design work may propose something stronger.

## Evidence on Hand
- Experience: CraftHive, Technical Product Intern through MRU's Tech LiftOff
  program; UAIS Clip AI, Software Engineer (not a lead title).
- Projects: Football Insights (React, TypeScript, FastAPI, PostgreSQL) is
  in progress and must always be labelled that way.
- Not yet provided: resume PDF, project images, honours, education details,
  missing dates, locations, and highlights. Use placeholders and never
  invent titles, dates, results, or metrics.

## Product Principles
1. Accuracy over impressiveness: every claim must be true and checkable.
2. The resume is always one click away, on every layout.
3. Built for a skim: a recruiter should get the picture in under a minute.
4. Room to grow: new experience, projects, and pages slot in through data.
5. The craft is the proof: the site itself should show the attention to
   detail the positioning claims.

## Accessibility & Inclusion
- Respect `prefers-reduced-motion`: animations and the custom cursor turn
  off for visitors who have asked their system for less motion.
- Privacy: no phone number anywhere on the site or in the public resume PDF.

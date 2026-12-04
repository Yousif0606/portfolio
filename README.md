# Yousif Al-Anbaki · Portfolio

**Live site: [yousif-alanbaki.vercel.app](https://yousif-alanbaki.vercel.app)**

My personal portfolio. Designed and built from scratch, no template, using an AI-assisted workflow with Claude Code and a real team-style Git process (issues, one branch per issue, pull requests, CI).

## Stack

- **React 19 + TypeScript**, bundled with **Vite**
- **Tailwind CSS v4**, themed with CSS `@theme` tokens
- **Vitest + React Testing Library** for tests
- **GitHub Actions** for CI, **Vercel** for hosting
- **Formspree** for the contact form (no backend)

## Design

The look is called **Waybill**: every section is a shipping label on corrugated cardboard. Numbered routing slip for navigation, mono "field" rows, a yellow priority sticker reserved for statuses like *In progress*, and die-cut tear-off strips for links. The full design system lives in [`DESIGN.md`](DESIGN.md).

## Features

- Sticky routing-slip nav that highlights the section you're reading (top bar on phones)
- Experience and Education as keyboard-accessible accordions sharing one component
- Featured project cards plus a "More projects" list, all driven by data files
- Contact form with validation, sending and error states, spam trap
- Custom gold cursor with a particle trail, off on touch devices and with reduced motion
- Mobile pass: 44px+ tap targets, resume button first on phones

## How it's built

Every feature started as a GitHub issue with testable acceptance criteria, got its own branch, and merged through a pull request. CI runs lint, tests and a production build on every PR, and Vercel runs the tests again before deploying, so a failing test blocks the live site. Every branch gets its own preview URL.

Content (projects, experience, education, honours, profile) lives in `src/data/`, separate from the components. Adding a project is one new entry in `src/data/projects.ts`.

## Run it locally

```sh
npm install
npm run dev     # http://localhost:5173
npm test        # run the tests
npm run build   # type-check and build to dist/
```

Requires Node 20.19+ or 22.12+.

## Project structure

```
src/
  data/        content: profile, experience, projects, education, honours
  sections/    page sections (About, Experience, Projects, ...)
  components/  shared pieces (Accordion, Button, SiteNav, Cursor, ContactForm)
  hooks/       useActiveSection for the nav highlight
```

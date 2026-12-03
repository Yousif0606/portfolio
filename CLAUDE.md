# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site: Vite 8 + React 19 + TypeScript 7 + Tailwind CSS v4. Requires Node 20.19+ or 22.12+. Work is tracked in GitHub issues and done on per-issue branches (e.g. `1-setup-vite`).

## Commands

- `npm run dev` — dev server at http://localhost:5173
- `npm run build` — `tsc -b` type-check, then production build to `dist/`. A type error fails the build.
- `npm run lint` — oxlint (config in `.oxlintrc.json`; not ESLint)
- `npm run preview` — serve the built `dist/`
- `npm test` — Vitest + React Testing Library, run once (`npm run test:watch` to re-run on save)

CI (`.github/workflows/ci.yml`) runs lint, tests and build on every PR. Vercel builds with `npm test && npm run build` (`vercel.json`), so a failing test blocks the deploy.

## Architecture notes

- Entry: `index.html` → `src/main.tsx` (imports `src/index.css`, renders `<App />` in StrictMode) → `src/App.tsx`.
- Tailwind v4 is wired via the `@tailwindcss/vite` plugin in `vite.config.ts`. There is no `tailwind.config.js` or PostCSS config; `src/index.css` is just `@import "tailwindcss";`. Theme customization goes in CSS with `@theme`, not a JS config.
- TypeScript uses project references: `tsconfig.app.json` covers `src/`, `tsconfig.node.json` covers `vite.config.ts`.
- `tsconfig.app.json` enables `verbatimModuleSyntax` (type-only imports must use `import type`), `erasableSyntaxOnly` (no `enum`, `namespace`, or constructor parameter properties), and `noUnusedLocals`/`noUnusedParameters` (unused code fails the build).
- Static files in `public/` are served from the site root (e.g. `/favicon.svg`).

## Content rules

- Projects and experience live in data files (e.g. `src/data/projects.ts`, `src/data/experience.ts`), never hardcoded in components.
- Projects have a `featured` flag. The top 3 featured get large showcase cards, the rest go in a smaller list.
- Leave room for future entries (a "Freelance site creator" experience linking to its own page, a startup). Don't build them until asked.
- Accuracy matters. Never invent projects, titles, dates or results.
  - Football Insights (React, TypeScript, FastAPI, PostgreSQL) is in progress. Always label it that way.
  - CraftHive: Technical Product Intern through MRU's Tech LiftOff program.
  - UAIS Clip AI: Software Engineer (don't claim a lead title).

## How to work with me

- I'm learning. Explain what you changed and why in plain words.
- Plan first and wait for my OK before editing files or running installs.
- One issue per branch. Never commit, push or open PRs unless I ask.
- Keep changes small.
- Never add Co-Authored-By trailers or "Generated with Claude Code" lines to commits or PRs.
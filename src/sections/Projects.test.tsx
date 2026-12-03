import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { projects } from '../data/projects'
import { Projects } from './Projects'

describe('Projects', () => {
  it('lists every project without a large card in the compact list', () => {
    render(<Projects />)
    const list = screen.getByRole('article', { name: 'More projects' })
    const featured = projects.filter((p) => p.featured).slice(0, 3)
    const rest = projects.filter((p) => !featured.includes(p))

    expect(within(list).getAllByRole('listitem')).toHaveLength(rest.length)
    for (const project of rest) {
      const row = within(list).getByRole('heading', { name: project.title }).closest('li')!
      const github = within(row).queryByRole('link', { name: `${project.title} on GitHub` })
      // Links only when they exist.
      if (project.github) expect(github).toHaveAttribute('href', project.github)
      else expect(github).toBeNull()
    }
  })
})

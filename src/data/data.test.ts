import { describe, expect, it } from 'vitest'
import { projects } from './projects'

// Every data file's raw text, so the phone check sees exactly what ships.
const dataFiles = import.meta.glob<string>('./*.ts', { query: '?raw', import: 'default', eager: true })

// Phone-like digit runs (e.g. 780-555-1234, (403) 555 1234, +1 587 555 1234) or a tel: link.
const PHONE = /(\+?\d[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}|tel:/i

describe('content rules', () => {
  it('has no phone number anywhere in src/data', () => {
    const files = Object.entries(dataFiles).filter(([path]) => !path.endsWith('.test.ts'))
    expect(files.length).toBeGreaterThan(0)
    for (const [path, text] of files) {
      expect(text, `phone number found in ${path}`).not.toMatch(PHONE)
    }
  })

  it('shows Football Insights as in progress', () => {
    const football = projects.find((p) => p.title === 'Football Insights')
    expect(football).toBeDefined()
    expect(football?.status).toBe('in-progress')
  })

  it('features at most 3 projects', () => {
    expect(projects.filter((p) => p.featured).length).toBeLessThanOrEqual(3)
  })
})

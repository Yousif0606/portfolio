import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AccordionItem } from './Accordion'

function setup() {
  render(<AccordionItem header="Software Engineer">Panel details</AccordionItem>)
  const button = screen.getByRole('button', { name: 'Software Engineer' })
  const panel = document.getElementById(button.getAttribute('aria-controls')!)!
  return { button, panel, user: userEvent.setup() }
}

describe('AccordionItem', () => {
  it('starts closed', () => {
    const { button, panel } = setup()
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('inert')
  })

  it('opens and closes on click', async () => {
    const { button, panel, user } = setup()
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(panel).not.toHaveAttribute('inert')
    expect(panel).toHaveTextContent('Panel details')

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('inert')
  })

  it('opens with the keyboard', async () => {
    const { button, user } = setup()
    button.focus()
    await user.keyboard('{Enter}')
    expect(button).toHaveAttribute('aria-expanded', 'true')
  })
})

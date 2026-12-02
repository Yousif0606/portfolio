import { useId, useState, type ReactNode } from 'react'

type AccordionItemProps = {
  // Row content shown while collapsed. Use inline elements (spans): it sits inside a <button>.
  header: ReactNode
  children: ReactNode
  defaultOpen?: boolean
  headingLevel?: 'h3' | 'h4'
  className?: string
}

// One expandable row. Each row opens on its own, so several can be open at once.
// A real <button> gives Enter, Space and Tab for free; aria-expanded tells screen readers the state.
export function AccordionItem({
  header,
  children,
  defaultOpen = false,
  headingLevel: Heading = 'h3',
  className = '',
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <div className={className}>
      <Heading className="m-0">
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-start gap-4 px-5 py-5 text-left transition-colors duration-150 hover:bg-ink/[0.04] focus-visible:outline-offset-[-4px] md:px-10 motion-reduce:transition-none"
        >
          <span className="min-w-0 flex-1">{header}</span>
          <PlusIcon open={open} />
        </button>
      </Heading>

      {/* Grid rows 0fr -> 1fr animates height without measuring it. `inert` hides closed content from keyboard and screen readers. */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-peel motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  )
}

// A drawn plus that rotates 45° into an ×.
function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`mt-0.5 size-5 shrink-0 transition-transform duration-300 ease-peel motion-reduce:transition-none ${
        open ? 'rotate-45' : ''
      }`}
    >
      <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" fill="none" />
    </svg>
  )
}

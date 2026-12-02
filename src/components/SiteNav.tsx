import { useEffect, useRef } from 'react'
import { Button } from './Button'
import { profile } from '../data/profile'
import { sectionNumber, sections } from '../data/sections'

type NavProps = { active: string }

// Wide screens: a routing slip stuck beside the labels.
export function RoutingSlip({ active }: NavProps) {
  return (
    <nav aria-label="Sections" className="sticky top-10 hidden text-ink drop-shadow-label xl:block">
      <div className="bg-label notch-bottom">
        <p className="border-b-[1.5px] border-rule px-5 py-3 font-mono text-sm uppercase [font-stretch:112.5%]">
          Route
        </p>
        <ol>
          {sections.map((section, i) => {
            const current = section.id === active
            return (
              <li key={section.id} className="border-t border-rule first:border-t-0">
                <a
                  href={`#${section.id}`}
                  aria-current={current ? 'location' : undefined}
                  className={`grid grid-cols-[3rem_1fr] items-baseline px-5 py-3 no-underline transition-colors duration-150 focus-visible:outline-offset-[-4px] motion-reduce:transition-none ${
                    current ? 'bg-ink text-label focus-visible:outline-label' : 'hover:bg-ink/[0.04]'
                  }`}
                >
                  <span className="font-display text-3xl leading-none font-black tabular-nums [font-stretch:72%]">
                    {sectionNumber(i)}
                  </span>
                  <span className="font-mono text-sm uppercase">{section.label}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="border-t-[1.5px] border-dashed border-rule bg-label p-4 notch-top">
        <Button href={profile.resume} external className="w-full">
          Open resume
        </Button>
      </div>
    </nav>
  )
}

// Phones and narrower screens: a pinned strip with swipeable section codes and a Resume button.
export function TopBar({ active }: NavProps) {
  const listRef = useRef<HTMLOListElement>(null)

  // Keep the current item in view inside the strip, without moving the page.
  useEffect(() => {
    const list = listRef.current
    const item = list?.querySelector<HTMLElement>('[aria-current]')
    if (!list || !item) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ left: item.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' })
  }, [active])

  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-20 flex items-stretch bg-label text-ink drop-shadow-label xl:hidden"
    >
      <ol
        ref={listRef}
        className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section, i) => {
          const current = section.id === active
          return (
            <li key={section.id} className="shrink-0 border-r border-rule last:border-r-0">
              <a
                href={`#${section.id}`}
                aria-current={current ? 'location' : undefined}
                className={`flex h-full items-baseline gap-2 px-4 py-3 no-underline focus-visible:outline-offset-[-4px] ${
                  current ? 'bg-ink text-label focus-visible:outline-label' : ''
                }`}
              >
                <span className="font-display text-xl leading-none font-black tabular-nums [font-stretch:72%]">
                  {sectionNumber(i)}
                </span>
                <span className="font-mono text-sm uppercase">{section.label}</span>
              </a>
            </li>
          )
        })}
      </ol>
      <div className="flex shrink-0 items-center border-l-[1.5px] border-rule px-3 py-1">
        <Button href={profile.resume} external size="sm">
          Resume
        </Button>
      </div>
    </nav>
  )
}

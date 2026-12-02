import { AccordionItem } from './Accordion'

// One row in a tracking-history list. Sections map their own data into this shape.
export type TrackingEntry = {
  id: string
  dates: string
  title: string
  subtitle: string
  location: string
  summary: string
  highlights?: string[]
}

type TrackingSectionProps = {
  id: string
  heading: string
  entries: TrackingEntry[]
  // Caption above the highlights list in an opened row.
  highlightsLabel?: string
}

// A section label that reads like a parcel's tracking history: one dated scan row per entry.
// Used by Experience and Education.
export function TrackingSection({ id, heading, entries, highlightsLabel = 'Key highlights' }: TrackingSectionProps) {
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-20 xl:scroll-mt-10">
      <div className="w-full max-w-5xl bg-label text-ink drop-shadow-label">
        <h2
          id={headingId}
          className="px-5 pt-6 pb-6 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase [font-stretch:72%] md:px-10 md:pt-10 md:pb-8"
        >
          {heading}
        </h2>

        <ul className="border-t-[1.5px] border-rule">
          {entries.map((entry) => (
            <li key={entry.id} className="border-t border-rule first:border-t-0">
              <AccordionItem
                header={
                  <span className="grid grid-cols-1 gap-y-1.5 [grid-template-areas:'date'_'role'_'loc'] md:grid-cols-[13rem_1fr_9rem] md:gap-x-6 md:[grid-template-areas:'date_role_loc']">
                    <span className="font-mono text-sm whitespace-nowrap tabular-nums [grid-area:date] md:pt-1">
                      {entry.dates}
                    </span>
                    <span className="block [grid-area:role]">
                      <span className="block text-lg leading-snug font-bold">{entry.title}</span>
                      <span className="block leading-snug">{entry.subtitle}</span>
                    </span>
                    <span className="font-mono text-sm [grid-area:loc] md:pt-1 md:text-right">{entry.location}</span>
                  </span>
                }
              >
                <div className="px-5 pb-7 md:grid md:grid-cols-[13rem_1fr] md:gap-x-6 md:px-10 md:pr-[4.75rem]">
                  <div className="md:col-start-2">
                    <p className="max-w-[65ch] leading-relaxed">{entry.summary}</p>

                    {entry.highlights && entry.highlights.length > 0 && (
                      <>
                        <h4 className="mt-5 font-mono text-sm uppercase [font-stretch:112.5%]">{highlightsLabel}</h4>
                        <ul className="mt-2 max-w-[65ch] space-y-2 leading-relaxed">
                          {entry.highlights.map((item) => (
                            <li
                              key={item}
                              className="relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:bg-ink before:content-['']"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </AccordionItem>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

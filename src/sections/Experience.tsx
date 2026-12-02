import { AccordionItem } from '../components/Accordion'
import { experience } from '../data/experience'

// Experience reads like a parcel's tracking history: one dated scan row per role.
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 xl:scroll-mt-10">
      <div className="w-full max-w-5xl bg-label text-ink drop-shadow-label">
        <h2
          id="experience-heading"
          className="px-5 pt-6 pb-6 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase [font-stretch:72%] md:px-10 md:pt-10 md:pb-8"
        >
          Experience
        </h2>

        <ul className="border-t-[1.5px] border-rule">
          {experience.map((job) => (
            <li key={job.id} className="border-t border-rule first:border-t-0">
              <AccordionItem
                header={
                  <span className="grid grid-cols-1 gap-y-1.5 [grid-template-areas:'date'_'role'_'loc'] md:grid-cols-[13rem_1fr_9rem] md:gap-x-6 md:[grid-template-areas:'date_role_loc']">
                    <span className="font-mono text-sm whitespace-nowrap tabular-nums [grid-area:date] md:pt-1">
                      {job.start} – {job.end ?? 'Present'}
                    </span>
                    <span className="block [grid-area:role]">
                      <span className="block text-lg leading-snug font-bold">{job.title}</span>
                      <span className="block leading-snug">
                        {job.organization}
                        {job.organizationDetail && ` · ${job.organizationDetail}`}
                      </span>
                    </span>
                    <span className="font-mono text-sm [grid-area:loc] md:pt-1 md:text-right">
                      {job.location}
                    </span>
                  </span>
                }
              >
                <div className="px-5 pb-7 md:grid md:grid-cols-[13rem_1fr] md:gap-x-6 md:px-10 md:pr-[4.75rem]">
                  <div className="md:col-start-2">
                    <p className="max-w-[65ch] leading-relaxed">{job.summary}</p>

                    <h4 className="mt-5 font-mono text-sm uppercase [font-stretch:112.5%]">Key highlights</h4>
                    <ul className="mt-2 max-w-[65ch] space-y-2 leading-relaxed">
                      {job.highlights.map((item) => (
                        <li
                          key={item}
                          className="relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:bg-ink before:content-['']"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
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

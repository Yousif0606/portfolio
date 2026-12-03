import type { ReactNode } from 'react'
import { Button } from '../components/Button'
import { projects, type Project } from '../data/projects'

const featured = projects.filter((p) => p.featured).slice(0, 3)
// Everything without a large card, in data-file order.
const more = projects.filter((p) => !featured.includes(p))

const caption = 'uppercase [font-stretch:112.5%]'

function statusText(project: Project) {
  if (project.status === 'in-progress') return 'In progress'
  return `Completed${project.completed ? ` · ${project.completed}` : ''}`
}

// Projects: a heading label, each featured project as a large parcel label, then a compact list of the rest.
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 xl:scroll-mt-10">
      <div className="flex w-full max-w-5xl flex-col gap-6 md:gap-10">
        <div className="bg-label text-ink drop-shadow-label">
          <h2
            id="projects-heading"
            className="px-5 py-6 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase [font-stretch:72%] md:px-10 md:py-10"
          >
            Projects
          </h2>
        </div>

        {featured.map((project, i) => (
          <ProjectLabel key={project.id} project={project} number={String(i + 1).padStart(2, '0')} />
        ))}

        {more.length > 0 && <MoreProjects projects={more} />}
      </div>
    </section>
  )
}

function ProjectLabel({ project, number }: { project: Project; number: string }) {
  const hasLinks = Boolean(project.github || project.demo)
  const titleId = `project-${project.id}`

  return (
    <article aria-labelledby={titleId} className="text-ink drop-shadow-label">
      <div className={`grid bg-label lg:grid-cols-2 ${hasLinks ? 'notch-bottom' : ''}`}>
        <div className="border-b border-rule p-5 md:p-8 lg:border-r lg:border-b-0">
          {project.image && project.imageFit === 'contain' ? (
            // Tall screenshot: keep the 16:10 frame, sit the whole image in the middle of it on the label background.
            <div className="flex aspect-[16/10] w-full items-center justify-center p-3 ring-1 ring-rule sm:p-4">
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
                className="h-full w-auto max-w-full object-contain ring-1 ring-rule"
              />
            </div>
          ) : project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={1600}
              height={1000}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover ring-1 ring-rule"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center border-[1.5px] border-dashed border-rule font-mono text-sm uppercase">
              Screenshot awaiting pickup
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex items-baseline gap-4 px-5 pt-6 md:px-8 md:pt-8">
            <span
              aria-hidden="true"
              className="font-display text-[clamp(2.5rem,5vw,3.5rem)] leading-none font-black tabular-nums [font-stretch:72%]"
            >
              {number}
            </span>
            <h3
              id={titleId}
              className="font-display text-[clamp(1.75rem,3.2vw,2.25rem)] leading-[0.95] font-black tracking-[-0.01em] text-balance uppercase [font-stretch:72%]"
            >
              {project.title}
            </h3>
          </div>

          <p className="max-w-[65ch] px-5 pt-4 pb-6 leading-relaxed md:px-8">{project.description}</p>

          <dl className="mt-auto grid border-t border-rule font-mono text-sm sm:grid-cols-[8.5rem_1fr]">
            <Field label="Type" value={project.category} first />
            {project.context && <Field label="Context" value={project.context} />}
            {project.stack && <Field label="Stack" value={project.stack.join(' · ')} />}
            <Field
              label="Status"
              value={
                project.status === 'in-progress' ? (
                  <span className="inline-block -rotate-1 bg-priority px-2.5 py-1 font-semibold uppercase shadow-sticker">
                    In progress
                  </span>
                ) : (
                  statusText(project)
                )
              }
            />
          </dl>
        </div>
      </div>

      {hasLinks && (
        <div className="flex flex-wrap justify-end gap-3 border-t-[1.5px] border-dashed border-rule bg-label px-5 py-5 notch-top md:px-8">
          {project.github && (
            <Button variant={project.demo ? 'secondary' : 'primary'} href={project.github} external>
              GitHub
            </Button>
          )}
          {project.demo && (
            <Button href={project.demo} external>
              Live demo
            </Button>
          )}
        </div>
      )}
    </article>
  )
}

// One label holding a row per smaller project: title, short description, stack in mono, links only when they exist.
function MoreProjects({ projects }: { projects: Project[] }) {
  return (
    <article aria-labelledby="more-projects-heading" className="bg-label text-ink drop-shadow-label">
      <h3
        id="more-projects-heading"
        className="px-5 pt-6 pb-5 font-display text-[clamp(1.75rem,3.2vw,2.25rem)] leading-[0.95] font-black tracking-[-0.01em] uppercase [font-stretch:72%] md:px-8 md:pt-8"
      >
        More projects
      </h3>
      <ul className="border-t-[1.5px] border-rule">
        {projects.map((project) => (
          <li
            key={project.id}
            className="grid gap-4 border-t border-rule px-5 py-5 first:border-t-0 md:grid-cols-[1fr_auto] md:items-start md:gap-8 md:px-8"
          >
            <div>
              <h4 className="text-lg leading-snug font-bold">{project.title}</h4>
              <p className="mt-1 max-w-[65ch] leading-relaxed">{project.description}</p>
              <p className="mt-3 font-mono text-sm">
                {[project.category, project.context].filter(Boolean).join(' · ')}
              </p>
              {project.stack && <p className="font-mono text-sm">{project.stack.join(' · ')}</p>}
              <p className="font-mono text-sm">{statusText(project)}</p>
            </div>
            {(project.github || project.demo) && (
              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <Button variant="secondary" size="sm" href={project.github} external aria-label={`${project.title} on GitHub`}>
                    GitHub
                  </Button>
                )}
                {project.demo && (
                  <Button size="sm" href={project.demo} external aria-label={`${project.title} live demo`}>
                    Live demo
                  </Button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </article>
  )
}

function Field({ label, value, first = false }: { label: string; value: ReactNode; first?: boolean }) {
  const rule = first ? '' : 'border-t border-rule'
  return (
    <>
      <dt className={`${rule} px-5 pt-3 pb-1 sm:pb-3 md:px-8 ${caption}`}>{label}</dt>
      <dd className={`px-5 pb-3 sm:pt-3 sm:pl-0 md:pr-8 ${first ? '' : 'sm:border-t sm:border-rule'}`}>{value}</dd>
    </>
  )
}

import { TrackingSection } from '../components/TrackingSection'
import { experience } from '../data/experience'

const entries = experience.map((job) => ({
  id: job.id,
  dates: `${job.start} – ${job.end ?? 'Present'}`,
  title: job.title,
  subtitle: job.organizationDetail ? `${job.organization} · ${job.organizationDetail}` : job.organization,
  location: job.location,
  summary: job.summary,
  highlights: job.highlights,
}))

export function Experience() {
  return <TrackingSection id="experience" heading="Experience" entries={entries} />
}

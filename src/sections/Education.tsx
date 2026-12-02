import { TrackingSection } from '../components/TrackingSection'
import { education } from '../data/education'

const entries = education.map((item) => ({
  id: item.id,
  dates: `${item.start} – ${item.end ?? 'Present'}`,
  title: `${item.degree}, ${item.field}`,
  subtitle: item.school,
  location: item.location,
  summary: item.summary,
  highlights: item.highlights,
}))

export function Education() {
  return <TrackingSection id="education" heading="Education" entries={entries} highlightsLabel="Highlights" />
}

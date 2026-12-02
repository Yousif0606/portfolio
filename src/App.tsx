import { Cursor } from './components/Cursor'
import { RoutingSlip, TopBar } from './components/SiteNav'
import { sections } from './data/sections'
import { useActiveSection } from './hooks/useActiveSection'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Honours } from './sections/Honours'
import { Projects } from './sections/Projects'

const sectionIds = sections.map((s) => s.id)

function App() {
  const active = useActiveSection(sectionIds)

  return (
    <>
      <Cursor />
      <TopBar active={active} />
      <div className="px-4 py-10 md:px-10 xl:grid xl:grid-cols-[minmax(0,64rem)_15rem] xl:items-start xl:justify-center xl:gap-10">
        <main className="flex flex-col gap-10 md:gap-16">
          <About />
          <Experience />
          <Projects />
          <Education />
          <Honours />
          <Contact />
        </main>
        <RoutingSlip active={active} />
      </div>
    </>
  )
}

export default App

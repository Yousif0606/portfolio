import { About } from './sections/About'
import { Experience } from './sections/Experience'

function App() {
  return (
    <main className="flex flex-col gap-10 px-4 py-10 md:gap-16 md:px-10">
      <About />
      <Experience />
    </main>
  )
}

export default App

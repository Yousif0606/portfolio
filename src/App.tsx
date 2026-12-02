import { Button } from './components/Button'

// Temporary token demo for issue #4. Real sections arrive in later issues.
const caption = 'text-ink uppercase [font-stretch:112.5%]'

function App() {
  return (
    <main className="flex min-h-dvh items-center px-4 py-10 md:px-10">
      <article className="w-full max-w-5xl text-ink drop-shadow-label">
        <div className="bg-label notch-bottom">
          <div className="px-5 pt-6 pb-8 md:px-10 md:pt-10 md:pb-10">
            <h1 className="font-display text-[clamp(3rem,11vw,6rem)] leading-[0.88] font-black tracking-[-0.02em] text-balance uppercase [font-stretch:72%] [word-spacing:0.08em]">
              Yousif <span className="whitespace-nowrap">Al-Anbaki</span>
            </h1>
          </div>

          <hr className="border-t-[1.5px] border-rule" />

          <dl className="grid font-mono text-sm tabular-nums sm:grid-cols-[13rem_1fr]">
            <dt className={`px-5 pt-4 md:px-10 sm:pb-4 ${caption}`}>Service</dt>
            <dd className="px-5 pb-4 sm:pt-4 md:px-10 sm:pl-0">Software developer</dd>

            <dt className={`border-t border-rule px-5 pt-4 md:px-10 sm:pb-4 ${caption}`}>Site status</dt>
            <dd className="px-5 pt-1 pb-4 sm:border-t sm:border-rule sm:pt-4 md:px-10 sm:pl-0">
              <span className="inline-block -rotate-1 bg-priority px-2.5 py-1 font-semibold uppercase shadow-sticker">
                In progress
              </span>
            </dd>
          </dl>
        </div>

        {/* Tear-off stub: perforated edge, die-cut notches where it meets the label. */}
        <div className="flex flex-wrap justify-end gap-3 border-t-[1.5px] border-dashed border-rule bg-label px-5 py-5 notch-top md:px-10">
          <Button variant="secondary" href="https://github.com/Yousif0606" external>
            GitHub
          </Button>
          <Button href="/resume.pdf" external>
            Open resume
          </Button>
        </div>
      </article>
    </main>
  )
}

export default App

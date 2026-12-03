import { Button } from '../components/Button'
import { profile } from '../data/profile'

const caption = 'uppercase [font-stretch:112.5%]'
const row = 'border-t border-rule px-5 py-4 md:px-10'

// The main label: headline in display type with a short summary, then the profile block, then the tear-off stub.
export function About() {
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section id="about" aria-labelledby="about-name" className="scroll-mt-20 xl:scroll-mt-10">
      <article className="w-full max-w-5xl text-ink drop-shadow-label">
        <div className="bg-label notch-bottom">
          <div className="px-5 pt-6 pb-8 md:px-10 md:pt-10 md:pb-10">
            <p className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-[0.88] font-black tracking-[-0.02em] text-balance uppercase [font-stretch:72%] [word-spacing:0.08em]">
              {profile.headline}
            </p>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-pretty md:mt-6">{profile.summary}</p>
          </div>

          <div className="grid border-t-[1.5px] border-rule sm:grid-cols-[auto_1fr]">
            <div className="px-5 pt-5 sm:border-r sm:border-rule sm:p-6 md:p-10">
              <img
                src={profile.photo}
                alt={`Photo of ${profile.name}`}
                width={160}
                height={160}
                className="size-28 object-cover object-[50%_15%] sm:size-40"
              />
            </div>

            <div>
              <h1
                id="about-name"
                className="px-5 pt-4 pb-5 font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-black tracking-[-0.01em] uppercase [font-stretch:72%] [word-spacing:0.08em] sm:pt-6 md:px-10 md:pt-10"
              >
                {first} <span className="whitespace-nowrap">{rest.join(' ')}</span>
              </h1>

              <dl className="grid font-mono text-sm md:grid-cols-[10rem_1fr]">
                <dt className={`${row} pb-1 md:pb-4 ${caption}`}>Service</dt>
                <dd className={`px-5 pb-4 md:border-t md:border-rule md:pt-4 md:pl-0`}>{profile.role}</dd>

                <dt className={`${row} pb-1 md:pb-4 ${caption}`}>Status</dt>
                <dd className="px-5 pt-1 pb-4 md:border-t md:border-rule md:pt-4 md:pl-0">
                  <span className="inline-block -rotate-1 bg-priority px-2.5 py-1 font-semibold uppercase shadow-sticker">
                    {profile.status}
                  </span>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Phones: Resume first and full width, LinkedIn and GitHub side by side under it. Wider: one row, Resume last. */}
        <div className="grid grid-cols-2 gap-3 border-t-[1.5px] border-dashed border-rule bg-label px-5 py-5 notch-top sm:flex sm:flex-wrap sm:justify-end md:px-10">
          <Button href={profile.resume} external className="col-span-2 sm:order-last">
            Open resume
          </Button>
          <Button variant="secondary" href={profile.links.linkedin} external>
            LinkedIn
          </Button>
          <Button variant="secondary" href={profile.links.github} external>
            GitHub
          </Button>
        </div>
      </article>
    </section>
  )
}

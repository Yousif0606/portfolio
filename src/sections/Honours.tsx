import { honours } from '../data/honours'

// Honours: one ruled row per entry. Date on the left, name and awarding organisation beside it.
export function Honours() {
  return (
    <section id="honours" aria-labelledby="honours-heading" className="scroll-mt-20 xl:scroll-mt-10">
      <div className="w-full max-w-5xl bg-label text-ink drop-shadow-label">
        <h2
          id="honours-heading"
          className="px-5 pt-6 pb-6 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase [font-stretch:72%] md:px-10 md:pt-10 md:pb-8"
        >
          Honours
        </h2>

        <ul className="border-t-[1.5px] border-rule">
          {honours.map((honour) => (
            <li
              key={honour.id}
              className="grid gap-y-1.5 border-t border-rule px-5 py-5 first:border-t-0 md:grid-cols-[13rem_1fr] md:gap-x-6 md:px-10"
            >
              <span className="font-mono text-sm whitespace-nowrap tabular-nums md:pt-1">{honour.date}</span>
              <span>
                <span className="block text-lg leading-snug font-bold">{honour.name}</span>
                <span className="block leading-snug">
                  {[honour.organisation, honour.detail].filter(Boolean).join(' · ')}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

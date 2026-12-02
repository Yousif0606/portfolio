import { Button } from '../components/Button'
import { ContactForm } from '../components/ContactForm'
import { profile } from '../data/profile'

// The closing label: a return address. Email opens the visitor's mail app, the form sends via Formspree; socials match About.
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 xl:scroll-mt-10">
      <article className="w-full max-w-5xl text-ink drop-shadow-label">
        <div className="bg-label notch-bottom">
          <h2
            id="contact-heading"
            className="px-5 pt-6 pb-6 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase [font-stretch:72%] md:px-10 md:pt-10 md:pb-8"
          >
            Let’s talk
          </h2>

          <dl className="grid gap-y-1 border-t-[1.5px] border-rule px-5 pt-5 pb-6 md:grid-cols-[13rem_1fr] md:items-baseline md:gap-x-6 md:px-10">
            <dt className="font-mono text-sm uppercase [font-stretch:112.5%]">Email</dt>
            <dd>
              <a
                href={`mailto:${profile.email}`}
                className="-my-2.5 inline-block py-2.5 text-[clamp(1.25rem,3vw,2rem)] leading-tight font-bold [overflow-wrap:anywhere] underline decoration-2 underline-offset-[0.18em] hover:decoration-[3px]"
              >
                {profile.email}
              </a>
            </dd>
          </dl>

          <ContactForm />
        </div>

        <div className="grid grid-cols-2 gap-3 border-t-[1.5px] border-dashed border-rule bg-label px-5 py-5 notch-top sm:flex sm:flex-wrap sm:justify-end md:px-10">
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

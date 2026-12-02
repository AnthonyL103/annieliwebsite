import { links } from '../data/profile'
import { strengths } from '../data/strengths'
import { LinkPill } from './LinkPill'
import { Mark } from './Mark'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Strengths() {
  return (
    <section id="strengths" className="portfolio-section relative pb-28 pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle
          eyebrow="Strengths"
          accent="sea"
          title={
            <>
              What makes me a <Mark delay={500}>strong candidate</Mark>
            </>
          }
          subtitle="How I work with people, solve problems, and make things."
        />

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-indigo-300/40 bg-linear-to-br from-slate-950 to-indigo-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-xl font-bold">Why I’m moving from healthcare into tech</h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
              How working in a women’s health practice led me to design my first product pitch.
            </p>
          </div>
          <a
            href={links.personalLetter.href}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start rounded-lg bg-indigo-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200 sm:self-auto"
          >
            Read my personal letter
          </a>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
          {strengths.map((s, i) => {
            return (
              <Reveal key={s.id} from="rise" delay={(i % 3) * 140} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <article
                  className="portfolio-card h-full p-7"
                >

                  <h3 className="font-display mt-1 text-xl font-semibold leading-snug text-navy">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink">{s.text}</p>
                  {s.link && (
                    <div className="mt-5">
                      <LinkPill link={s.link} accent={s.accent} />
                    </div>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

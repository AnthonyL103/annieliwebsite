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
          subtitle="The attributes and skills I would bring to a product team."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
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

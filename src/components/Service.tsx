import { service } from '../data/service'
import { accentStyles } from '../lib/accents'
import { LinkPill } from './LinkPill'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Service() {
  return (
    <section id="service" className="portfolio-section portfolio-section-tinted relative pb-28 pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle
          eyebrow="giving back"
          accent="coral"
          title="Showing up for my community"
          subtitle="Building a women’s health club from scratch, teaching kids about food, and spending time where care happens."
        />

        <div className="mt-16 columns-1 gap-8 sm:columns-2 [&>*]:mb-8 [&>*]:break-inside-avoid">
          {service.map((s, i) => {
            const a = accentStyles[s.accent]
            return (
              <Reveal key={s.id} from="rise" delay={(i % 2) * 140}>
                <article
                  className="portfolio-card group overflow-hidden pt-3"
                >
                  {s.image && (
                    <div className={`mx-3 mt-3 aspect-[16/10] overflow-hidden border border-ink/10 ${s.imageFit === 'contain' ? 'bg-white p-5' : ''}`}>
                      <img
                        src={s.image}
                        alt={s.imageAlt ?? s.title}
                        style={{ objectPosition: s.imagePos }}
                        className={`h-full w-full transition duration-500 group-hover:scale-105 ${s.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="px-6 pt-4">
                    <span className={`font-hand text-2xl leading-none ${a.text}`}>{s.tag}</span>
                    <h3 className="font-display mt-1 text-xl font-semibold leading-snug text-navy">{s.title}</h3>
                    <p className="text-xs font-bold text-muted">
                      {s.org}
                      {s.meta ? ` · ${s.meta}` : ''}
                    </p>
                  </div>
                  <div className="mx-0 mt-3 border-t-2 border-coral/50" />
                  <div className="px-6 pb-6 pt-2.5">
                    <p className="text-[15px] leading-7 text-ink">{s.text}</p>
                    {s.link && (
                      <div className="mt-4">
                        <LinkPill link={s.link} accent={s.accent} />
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

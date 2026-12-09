import sunsetOne from '../assets/photos/devs-beach-sunset-1.jpg'
import sunsetTwo from '../assets/photos/devs-beach-sunset-2.jpg'
import { life, moments } from '../data/life'
import { accentStyles } from '../lib/accents'
import { LinkPill } from './LinkPill'
import { Polaroid } from './Polaroid'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Life() {
  return (
    <section id="life" className="portfolio-section relative pb-32 pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle
          eyebrow="Interests and hobbies"
          accent="gold"
          title="Outside of Work"
        />

        <div className="mt-16 columns-1 gap-8 sm:columns-2 lg:columns-3 [&>*]:mb-9 [&>*]:break-inside-avoid">
          {life.map((l, i) => {
            const a = accentStyles[l.accent]
            return (
              <Reveal key={l.id} from="rise" delay={(i % 3) * 140}>
                <article
                  id={l.firstWeekStats ? 'creator-work' : undefined}
                  className="portfolio-card group overflow-hidden p-3 pb-5"
                >

                  {l.image && (
                    <div className="aspect-[4/3] overflow-hidden rounded-lg border border-ink/10 bg-sand">
                      <img
                        src={l.image}
                        alt={l.imageAlt ?? l.title}
                        style={{ objectPosition: l.imagePos }}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="px-2 pt-3">
                    <span className={`rounded-sm px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest ${a.chip}`}>{l.tag}</span>
                    <h3 className="font-hand mt-2 text-[1.9rem] font-bold leading-[1.05] text-navy">{l.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{l.text}</p>
                    {l.firstWeekStats && (
                      <div className="mt-4 rounded-md bg-navy-soft px-3 py-3">
                        <p className="text-sm font-bold text-navy">First week on TikTok</p>
                        <dl className="mt-2 grid grid-cols-3 gap-2">
                          {l.firstWeekStats.map(({ label, value }) => (
                            <div key={label} className="flex flex-col-reverse">
                              <dt className="text-xs font-semibold text-ink">{label}</dt>
                              <dd className="font-hand text-2xl font-bold leading-none text-navy">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                    {l.link && (
                      <div className="mt-4">
                        <LinkPill link={l.link} accent={l.accent} />
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
        <div className="relative mx-auto mt-20 max-w-3xl">
          <h3 className="font-hand mb-8 text-center text-4xl font-bold text-navy">Fun fact: I love sunsets</h3>
          <figure className="portfolio-card mb-10 p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-3">
              <img src={sunsetOne} alt="A sunset over the ocean at Dev’s Beach" className="aspect-[3/4] w-full rounded-lg object-cover" loading="lazy" />
              <img src={sunsetTwo} alt="Another view of the sunset from the coast" className="aspect-[3/4] w-full rounded-lg object-cover" loading="lazy" />
            </div>
            <figcaption className="px-2 pt-3 text-center text-sm text-ink">Sunset from Dev’s Beach near my house</figcaption>
          </figure>
          <div className="flex flex-wrap items-start justify-center gap-10 sm:gap-20">
            {moments.map((m, i) => (
              <Reveal key={m.src} from="rise" delay={i * 200}>
                <div className="relative">
                  <div className="w-52 sm:w-60">
                    <Polaroid src={m.src} alt={m.alt} caption={m.caption} ratio="aspect-[3/4]" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import retreatPhoto from '../assets/photos/healing-with-horses.jpg'
import { Fragment } from 'react'
import { service } from '../data/service'
import { LinkPill } from './LinkPill'
import { Polaroid } from './Polaroid'
import { SectionTitle } from './SectionTitle'

const bannerIcons: Record<string, string> = {
  'care-board': '♡',
  'care-social': '✦',
  kin: '❀',
  ed: '✚',
}

export function Service() {
  return (
    <section id="service" className="portfolio-section service-section py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle align="left" eyebrow="Leadership & volunteering" accent="coral" title="Showing up for my community" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {service.map((item) => {
            const featured = item.id === 'care-social'

            return (
              <Fragment key={item.id}>
                {item.id === 'kin' && (
                  <article id="healing-with-horses" className="service-banner grid rounded-3xl md:col-span-2 items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                      <p className="font-mono text-sm font-semibold uppercase tracking-wider text-coral-deep">Grief &amp; Trauma Retreat Intern</p>
                      <h3 className="mt-2 text-3xl font-bold tracking-tight text-navy">Healing with Horses</h3>
                      <p className="mt-2 text-sm font-semibold text-muted">Malibu, CA · Apr 30–May 2, 2026</p>
                      <p className="mt-5 leading-7 text-ink">
                        I supported psychotherapist Angela Schellenburg at a grief and trauma retreat for people who had recently lost someone they loved. I helped coordinate the retreat, prepare materials, and set up spaces for grief work, psychotherapy sessions, and Equine Wavelength Therapy activities.
                      </p>
                      <p className="mt-4 leading-7 text-ink">
                        I’ve always loved horses, and this retreat let me see a side of them I hadn’t thought about before. What stayed with me was watching people feel understood by the horses without having to explain what they were going through. Seeing grief and hope share the same space was an experience I’ll carry with me.
                      </p>
                    </div>
                    <Polaroid
                      src={retreatPhoto}
                      alt="Blankets and instruments arranged in a circle overlooking the ocean in Malibu"
                      caption="Our setup by the ocean in Malibu"
                      ratio="aspect-[4/5]"
                      pos="50% 58%"
                    />
                  </article>
                )}
                <article
                  id={item.id}
                  className={`service-banner flex min-w-0 flex-col gap-5 rounded-3xl p-5 sm:p-7 ${item.image ? 'md:col-span-2 md:flex-row md:items-center' : ''}`}
                >
                  <div className="min-w-0 flex-1">
                    {item.logo && (
                      <div className="mb-4 flex h-16 w-44 items-center justify-center rounded-xl border border-white bg-white/80 px-3 py-2">
                        <img src={item.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="service-icon grid size-9 shrink-0 place-items-center rounded-full text-xl leading-none">
                        {bannerIcons[item.id]}
                      </span>
                      <p className="text-sm font-bold text-[var(--service-accent)]">{item.org}</p>
                    </div>
                    <h3 className={`mt-3 font-bold tracking-tight text-navy ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{item.title}</h3>
                    {item.meta && (
                      <p className="mt-3 w-fit rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-[var(--service-accent)]">
                        {item.meta}
                      </p>
                    )}
                    <p className="mt-3 leading-relaxed text-ink">{item.text}</p>
                    {item.link && <div className="mt-4"><LinkPill link={item.link} accent={item.accent} /></div>}
                  </div>
                  {item.image && (
                    <div className={featured
                      ? 'rounded-2xl border border-white bg-white/80 p-2 shadow-lg shadow-fuchsia-950/10 md:w-[55%] md:shrink-0'
                      : 'w-24 self-start rounded-2xl border border-white bg-white/80 p-2 md:w-32 md:self-center'}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        className="block h-auto w-full rounded-xl"
                        loading="lazy"
                      />
                    </div>
                  )}
                </article>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}

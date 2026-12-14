import retreatPhoto from '../assets/photos/healing-with-horses.jpg'
import { photos } from '../data/photos'
import { links } from '../data/profile'
import { roles, workIntro } from '../data/work'
import { accentStyles } from '../lib/accents'
import { LinkPill } from './LinkPill'
import { Polaroid } from './Polaroid'
import { Reveal } from './Reveal'
import { Scribble } from './Scribble'
import { SectionTitle } from './SectionTitle'

export function Work() {
  return (
    <section id="work" className="portfolio-section portfolio-section-tinted relative pb-28 pt-20">
      <div className="mx-auto grid max-w-6xl items-start gap-16 px-6 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:max-w-none">
          <Reveal from="rise">
            <Polaroid
              src={photos.clinic}
              alt="A smiling practitioner in a white coat holding a tablet in a bright exam room"
              caption={workIntro.place}

              ratio="aspect-[4/5]"
              pos="60% 40%"

            />
          </Reveal>
          <Reveal from="rise" delay={400} className="absolute -bottom-8 -right-2 w-[46%] sm:-right-8">
            <div className="portfolio-card p-3">

              <img src={photos.cwwLogo} alt="Coastal Well Woman logo" className="h-auto w-full" loading="lazy" />
            </div>
          </Reveal>
        </div>

        <div>
          <SectionTitle align="left" eyebrow="Professional experience" accent="sea" title={workIntro.org} subtitle={workIntro.text} />
          <Reveal delay={200}>
            <div className="mt-5">
              <LinkPill link={links.coastalWellWoman} accent="sea" />
            </div>
          </Reveal>

          <div className="mt-10 flex flex-col gap-8">
            {roles.map((r, i) => {
              const a = accentStyles[r.accent]
              return (
                <Reveal key={r.id} from={i % 2 ? 'right' : 'left'} delay={i * 120}>
                  <article className="portfolio-card p-7">

                    <p className={`font-hand text-3xl leading-none ${a.text}`}>{r.eyebrow}</p>
                    <h3 className="font-display mt-2 text-2xl font-semibold leading-tight text-navy">{r.title}</h3>
                    <Scribble variant="underline" delay={400} className="h-3 w-40 text-gold" />
                    <p className="mt-3 text-[15px] leading-7 text-ink">{r.summary}</p>
                    <ul className="mt-2 space-y-0">
                      {r.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-7 text-muted">
                          <Scribble variant="check" strokeWidth={3} className="mt-1.5 h-5 w-5 shrink-0 text-palm" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-6 sm:px-10">
        <Reveal from="rise">
        <article id="healing-with-horses" className="portfolio-card grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-wider text-coral-deep">Grief &amp; Trauma Retreat Intern</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">Healing with Horses</h2>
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
        </Reveal>
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-6 sm:px-10">
        <article className="portfolio-card p-5 sm:p-8">
          <h2 className="text-xl font-bold text-navy">Babysitting</h2>
          <p className="mt-3 leading-relaxed text-ink">Throughout high school and college, I babysat for several families, caring for infants and older children, helping with daily routines, and tutoring school-aged kids. I found these jobs on my own by reaching out to families, sharing my experience, and interviewing to get to know them and what they needed.</p>
        </article>
      </div>
    </section>
  )
}

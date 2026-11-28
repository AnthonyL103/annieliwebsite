import { photos } from '../data/photos'
import { profile } from '../data/profile'
import { Mark } from './Mark'
import { Polaroid } from './Polaroid'
import { Reveal } from './Reveal'
import { Scribble } from './Scribble'
import { SectionTitle } from './SectionTitle'

const coursework = [
  'Fundamentals of Business Strategy',
  'Intermediate Python',
  'Quantitative analysis',
  'Scientific research',
  'Experimental project development',
  'Communication',
]

export function About() {
  return (
    <section id="about" className="portfolio-section relative pb-28 pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionTitle
            align="left"
            eyebrow="a little about me"
            accent="coral"
            title={
              <>
                Why <Mark>product management?</Mark>
              </>
            }
          />
          <Reveal delay={150}>
            <p className="mt-6 text-lg leading-relaxed text-ink">
              I’m a Biological Sciences student at UC Santa Barbara, actively pursuing opportunities to explore a career in product management.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              My experience in healthcare operations and content creation has sparked a deep interest in how the digital tools I use every day get built, along with a passion for making them more effective and intuitive.
            </p>
          </Reveal>

          <Reveal from="left" delay={250}>
            <div className="portfolio-card mt-9 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-sm bg-navy px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-gold">Education</span>
                <span className="font-hand text-2xl text-coral-deep">{profile.status}</span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-semibold text-navy">{profile.school}</h3>
              <p className="text-sm font-bold text-muted">{profile.degree}</p>
              <Scribble variant="underline" delay={600} className="mt-1 h-3 w-48 text-gold" />
              <div className="mt-4 flex flex-wrap gap-2">
                {coursework.map((c) => (
                  <span
                    key={c}
                    className={`rounded-sm border border-navy/20 bg-sea-soft px-2.5 py-1 text-xs font-bold text-navy`}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Reveal from="rise" delay={150}>
            <Polaroid
              src={photos.ucsbAerial}
              alt="Aerial view of the UC Santa Barbara campus at sunset"
              caption="UCSB from above"

              ratio="aspect-[4/4.6]"
              pos="38% 50%"
            />
          </Reveal>
          <Reveal from="rise" delay={450} className="absolute -bottom-12 -right-3 w-[34%] sm:-right-10">
            <Polaroid src={photos.annieDinner} alt="Annie at a patio dinner" ratio="aspect-square" pos="50% 30%" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

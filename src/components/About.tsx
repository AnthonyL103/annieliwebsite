import portrait from '../assets/photos/annie-portrait.jpg'
import { photos } from '../data/photos'
import { profile } from '../data/profile'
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
            eyebrow="Background"
            accent="coral"
            title="About me"
          />
          <Reveal delay={150}>
            <p className="mt-6 text-lg leading-relaxed text-ink">
              I’m a UCSB student, a Project CARE board member and social media director, and a fitness and nutrition creator.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Working in a clinic taught me to pay attention to how people use software under pressure. Creating content taught me to listen to the questions people actually ask. Both shape the way I approach product ideas.
            </p>
            <nav aria-label="Explore my work" className="mt-6 flex flex-wrap gap-2">
              <a href="#/projects" className="rounded-lg border border-navy/25 px-3 py-2 text-sm font-semibold text-navy hover:bg-white">Product & Tech</a>
              <a href="#creator-work" className="rounded-lg border border-navy/25 px-3 py-2 text-sm font-semibold text-navy hover:bg-white">Social Media & Marketing</a>
              <a href="#/experience" className="rounded-lg border border-navy/25 px-3 py-2 text-sm font-semibold text-navy hover:bg-white">Healthcare & Education</a>
            </nav>
          </Reveal>

          <Reveal from="left" delay={250}>
            <div className="portfolio-card mt-9 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-sm bg-navy px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-gold">Education</span>
                <span className="font-hand text-2xl text-coral-deep">Expected June 2028</span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-semibold text-navy">{profile.school}</h3>
              <p className="text-sm font-bold text-muted">{profile.degree}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">Product Management | Software Development | AI &amp; Technology | Biological Science</p>
              <Scribble variant="underline" delay={600} className="mt-1 h-3 w-48 text-gold" />
              <div className="mt-4 flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className={`rounded-sm border border-navy/20 bg-sea-soft px-2.5 py-1 text-xs font-bold text-navy`}
                  >
                    {course}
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
            <Polaroid src={portrait} alt="Portrait of Annie Li at dusk" ratio="aspect-square" pos="50% 20%" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

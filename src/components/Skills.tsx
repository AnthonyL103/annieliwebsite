import { skills } from '../data/strengths'
import { accentStyles } from '../lib/accents'
import { Reveal } from './Reveal'
import { Scribble } from './Scribble'
import { SectionTitle } from './SectionTitle'

export function Skills() {
  return (
    <section id="skills" className="portfolio-section portfolio-section-tinted relative pb-32 pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle eyebrow="Tools and experience" accent="palm" title="Skills" />

        <Reveal from="rise" delay={150} className="mt-14">
          <div className="portfolio-card px-6 py-10 sm:px-12">
            <div className="grid gap-x-10 gap-y-8 pl-4 sm:grid-cols-2 sm:pl-6 lg:grid-cols-3">
              {skills.map((s, gi) => (
                <div key={s.group}>
                  <h3 className={`font-hand text-3xl font-bold leading-none ${accentStyles[s.accent].text}`}>{s.group}</h3>
                  <Scribble variant="underline" delay={gi * 120} className="h-3 w-32 text-gold" />
                  <ul className="mt-2">
                    {s.items.map((it, i) => (
                      <li key={it} className="flex items-start gap-2.5 text-[15px] font-semibold leading-7 text-ink">
                        <Scribble variant="check" strokeWidth={3.2} delay={gi * 120 + i * 140} className="mt-1.5 h-5 w-5 shrink-0 text-palm" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

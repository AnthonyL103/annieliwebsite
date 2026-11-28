import type { Accent, Figure, Pitch } from '../data/types'
import { accentStyles } from '../lib/accents'
import { Reveal } from './Reveal'
import { Scribble } from './Scribble'

type Props = { pitch: Pitch; accent: Accent; index: number }

function FigureCard({ figure }: { figure: Figure }) {
  return (
    <figure
      className="portfolio-card h-full overflow-hidden p-2.5"
    >
      <img src={figure.src} alt={figure.alt} className="h-auto w-full border border-ink/10" loading="lazy" />
      <figcaption className="px-1 pb-0.5 pt-2 text-sm leading-tight text-ink">{figure.caption}</figcaption>
    </figure>
  )
}

/** A product case study with screenshots alongside the proposal. */
export function PitchFeature({ pitch: p, accent, index }: Props) {
  const a = accentStyles[accent]
  const [lead, ...rest] = p.figures
  const reverse = index % 2 === 1

  return (
    <article className={`grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div className="relative mx-auto w-full max-w-xl lg:sticky lg:top-24 lg:max-w-none">
        {lead && (
          <Reveal from="rise">
            <FigureCard figure={lead} />
          </Reveal>
        )}
        <div className="mt-6 grid grid-cols-2 gap-5">
          {rest.map((f, i) => (
            <Reveal key={f.src} from="rise" delay={250 + i * 180}>
              <FigureCard figure={f} />
            </Reveal>
          ))}
        </div>
        <Reveal from="rise" delay={700} className={`absolute ${reverse ? '-right-2 sm:-right-5' : '-left-2 sm:-left-5'} -top-5 z-10`}>
          <span className="rounded-lg border border-indigo-300 bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-900">
            {p.chip}
          </span>
        </Reveal>
      </div>

      <div>
        <Reveal from={reverse ? 'right' : 'left'}>
          <div className="relative inline-block">
            <span className={`font-mono text-sm font-semibold uppercase tracking-widest ${a.text}`}>{p.eyebrow}</span>
          </div>
          <h3 className="font-display mt-4 text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl">{p.title}</h3>
          <p className="mt-2 text-base text-muted">{p.byline}</p>
          <p className="mt-4 text-lg leading-relaxed text-ink">{p.summary}</p>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {p.story.map((s, i) => (
            <Reveal key={s.label} from="rise" delay={i * 110}>
              <div
                className="portfolio-card h-full p-5"
              >
                <h4 className={`text-lg font-semibold leading-tight ${a.text}`}>
                  {s.label}
                </h4>
                <p className="mt-2 text-[15px] leading-7 text-ink">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <h4 className="font-hand mt-9 text-3xl font-bold text-navy">{p.featuresTitle}</h4>
        </Reveal>
        <ul className="mt-3 space-y-3">
          {p.features.map((f, i) => (
            <Reveal key={f} from="left" delay={80 + i * 120}>
              <li className="flex gap-3 text-[15px] leading-relaxed text-ink">
                <Scribble variant="check" strokeWidth={3} delay={200 + i * 120} className="mt-0.5 h-6 w-6 shrink-0 text-palm" />
                {f}
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={300}>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className={`rounded-sm border border-gold-deep/30 bg-gold-soft px-3 py-1 text-xs font-extrabold text-navy`}
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">{p.disclaimer}</p>
        </Reveal>
      </div>
    </article>
  )
}

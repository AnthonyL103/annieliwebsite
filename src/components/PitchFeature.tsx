import { useRef } from 'react'
import type { Pitch } from '../data/types'
import { Reveal } from './Reveal'

function SpecTable({ label, rows }: { label: string; rows: Pitch['specs'] }) {
  return (
    <table className="w-full border-collapse text-left text-sm leading-relaxed">
      <thead className="border-y border-slate-300 bg-slate-100 font-mono text-xs text-navy">
        <tr><th scope="col" className="px-3 py-2.5">{label}</th><th scope="col" className="px-3 py-2.5">Details</th></tr>
      </thead>
      <tbody>
        {rows.map(([name, detail]) => (
          <tr key={name} className="border-b border-slate-200 last:border-0">
            <th scope="row" className="w-[30%] px-3 py-2.5 align-top font-semibold text-navy">{name}</th>
            <td className="px-3 py-2.5 align-top text-ink">{detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function PitchFeature({ pitch }: { pitch: Pitch }) {
  const walkthroughHeading = useRef<HTMLHeadingElement>(null)

  return (
    <article className="grid gap-5">
      <Reveal>
        <section className="overflow-hidden rounded-2xl border border-slate-700 bg-[#151e2d] p-5 text-slate-100 sm:p-7">
          <h2 className="text-2xl font-bold tracking-tight text-white">Overview &amp; Problem</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-200">{pitch.overview}</p>
          <dl className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {pitch.metadata.map(({ label, text }) => (
              <div key={label} className="rounded-lg border border-slate-600 bg-slate-950/40 px-3 py-2">
                <dt className="font-mono text-xs font-bold text-sky-200">{label}</dt>
                <dd className="mt-1 text-sm leading-snug text-slate-100">{text}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-semibold text-sky-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
            onClick={() => {
              walkthroughHeading.current?.focus({ preventScroll: true })
              walkthroughHeading.current?.scrollIntoView({ block: 'start' })
            }}
          >
            Continue to walkthrough <span aria-hidden="true">↓</span>
          </button>
        </section>
      </Reveal>
      <Reveal>
        <section className="rounded-2xl border border-slate-300 bg-white/90 p-5 sm:p-7">
          <h2 ref={walkthroughHeading} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold tracking-tight text-navy">Solution &amp; UI Walkthrough</h2>
          <p className="mt-2 text-sm text-muted">{pitch.disclaimer}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {pitch.figures.map(({ label, src, alt, caption }) => (
              <figure key={src} className="overflow-hidden rounded-xl border border-slate-300 bg-slate-50">
                <figcaption className="border-b border-slate-300 bg-slate-100 px-3 py-2 font-mono text-xs font-bold text-navy">{label}</figcaption>
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full image: ${label}`} className="group relative grid aspect-[16/10] place-items-center bg-slate-200/65 p-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-700">
                  <img src={src} alt={alt} loading="lazy" className="h-full min-h-0 w-full object-contain" />
                  <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-md bg-slate-950 px-2 py-1 text-xs font-bold text-white group-hover:bg-sky-800">↗</span>
                </a>
                <p className="px-3 py-2.5 text-sm leading-relaxed text-ink">{caption}</p>
              </figure>
            ))}
          </div>
        </section>
      </Reveal>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Reveal>
          <section className="overflow-hidden rounded-2xl border border-slate-300 bg-white/90">
            <h2 className="px-4 py-4 text-xl font-bold tracking-tight text-navy">Product &amp; Technical Specs</h2>
            <SpecTable label="Requirement" rows={pitch.specs} />
          </section>
        </Reveal>
        <Reveal>
          <section className="overflow-hidden rounded-2xl border border-slate-300 bg-white/90">
            <h2 className="px-4 pt-4 text-xl font-bold tracking-tight text-navy">Validation &amp; Success Metrics</h2>
            <p className="px-4 pb-4 pt-2 text-sm leading-relaxed text-ink">{pitch.validation}</p>
            <SpecTable label="Metric" rows={pitch.metrics} />
          </section>
        </Reveal>
      </div>
    </article>
  )
}

import type { Pitch } from '../data/types'
import { Reveal } from './Reveal'

function formatCopy(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>
    if (part.startsWith('`')) return <code key={index} className="break-all rounded bg-slate-100 px-1 text-[0.9em] text-slate-800">{part.slice(1, -1)}</code>
    return part
  })
}

const pages = [
  { id: 'walkthrough', label: 'Walkthrough' },
  { id: 'technical-specs', label: 'Technical Specs' },
] as const

export function PitchFeature({ pitch, subpage }: { pitch: Pitch; subpage: string }) {
  const activePage = subpage === 'technical-specs' ? subpage : 'walkthrough'
  const creator = pitch.id === 'creator-picks'

  return (
    <article className="grid gap-5">
      <Reveal>
        <header className="overflow-hidden rounded-2xl border border-slate-700 bg-[#151e2d] p-5 text-slate-100 sm:p-7">
          <ul aria-label="Project tags" className="flex flex-wrap gap-2">
            {pitch.tags.map((tag) => (
              <li key={tag} className="rounded-md border border-slate-600 bg-slate-950/40 px-2.5 py-1.5 font-mono text-xs font-bold text-sky-200">{tag}</li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-200">{pitch.summary}</p>
        </header>
      </Reveal>
      <nav aria-label={`${pitch.title} sections`} className="flex flex-wrap gap-2">
        {pages.map(({ id, label }) => (
          <a
            key={id}
            href={`#/projects/${pitch.id}/${id}`}
            aria-current={activePage === id ? 'page' : undefined}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-navy hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 aria-[current=page]:border-slate-800 aria-[current=page]:bg-slate-800 aria-[current=page]:text-white"
          >
            {label}
          </a>
        ))}
      </nav>
      {activePage === 'walkthrough' ? (
        <>
          <section className="rounded-2xl border border-slate-300 bg-white/90 p-5 sm:p-7">
            <h2 className="text-2xl font-bold tracking-tight text-navy">Overview &amp; Problem</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink">{formatCopy(pitch.overview)}</p>
            {pitch.problems && (
              <ul className="mt-4 grid gap-3 md:grid-cols-3">
                {pitch.problems.map(({ label, text }) => (
                  <li key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-ink">
                    <strong className="mb-1 block text-navy">{label}</strong>{text}
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className="rounded-2xl border border-slate-300 bg-white/90 p-5 sm:p-7">
            <h2 className="text-2xl font-bold tracking-tight text-navy">{pitch.walkthroughTitle}</h2>
            <ol className="mt-4 grid gap-4">
              {pitch.figures.map(({ label, src, alt, caption }, index) => (
                <li key={src} className="grid gap-3 rounded-xl border border-slate-300 bg-slate-50 p-4 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-5">
                  <div>
                    <h3 className="text-xl font-bold leading-snug text-navy sm:text-2xl"><span className="mr-2 font-mono text-base text-sky-800">{String(index + 1).padStart(2, '0')}</span>{label}</h3>
                    <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">{formatCopy(caption)}</p>
                  </div>
                  <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                    {creator ? (
                      <div className="overflow-hidden">
                        <img src={src} alt={alt} loading="lazy" className="block w-full -mt-[5.4%]" />
                      </div>
                    ) : (
                      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full image: ${label}`} className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-700">
                        <img src={src} alt={alt} loading="lazy" className="block w-full" />
                      </a>
                    )}
                    <figcaption className="border-t border-slate-200 bg-slate-100 px-4 py-3 text-base font-semibold leading-snug text-navy"><span className="mr-2 font-mono text-sm font-bold text-sky-900">Figure {index + 1}</span>{alt}</figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </section>
          {pitch.impact && (
            <aside aria-labelledby="clinic-impact" className="rounded-2xl border border-sky-900/25 bg-sky-50 p-5 sm:p-7">
              <h2 id="clinic-impact" className="text-2xl font-bold tracking-tight text-navy">Significance &amp; Clinic Impact</h2>
              <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-ink">
                {pitch.impact.map(({ label, text }) => (
                  <p key={label}><strong>{label}:</strong> {formatCopy(text)}</p>
                ))}
              </div>
            </aside>
          )}
        </>
      ) : (
        <>
          <section className="overflow-hidden rounded-2xl border border-slate-300 bg-white/90">
            <h2 className="px-5 py-4 text-2xl font-bold tracking-tight text-navy">{pitch.specsTitle}</h2>
            <dl className="divide-y divide-slate-200 border-t border-slate-200">
              {pitch.specs.map(({ id, label, text }) => (
                <div key={id} className="grid gap-2 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-5">
                  <dt className="font-bold text-navy"><span className="mb-1 block font-mono text-xs text-sky-800">{id}</span>{label}</dt>
                  <dd className="text-sm leading-relaxed text-ink">{formatCopy(text)}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="rounded-2xl border border-slate-300 bg-white/90 p-5 sm:p-7">
            {pitch.testing && (
              <div className="mb-6 border-b border-slate-200 pb-6">
                <h2 className="text-2xl font-bold tracking-tight text-navy">How I’d Test It</h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-ink">{formatCopy(pitch.testing.intro)}</p>
                <ol className="mt-4 list-decimal space-y-2 rounded-xl border border-slate-200 bg-slate-50 py-4 pl-9 pr-4 leading-relaxed text-ink marker:font-mono marker:text-sky-900">
                  {pitch.testing.cases.map(({ label, text }) => (
                    <li key={label}><strong>{label}</strong> — {formatCopy(text)}</li>
                  ))}
                </ol>
              </div>
            )}
            <h2 className="text-2xl font-bold tracking-tight text-navy">{pitch.metricsTitle}</h2>
            <dl className="mt-3 divide-y divide-slate-200">
              {pitch.metrics.map(({ label, text }) => (
                <div key={label} className="py-3">
                  <dt className="font-bold text-navy">{label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink">{formatCopy(text)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </>
      )}
    </article>
  )
}

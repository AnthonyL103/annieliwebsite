import { stats } from '../data/profile'

export function Stats() {
  return (
    <section id="stats" aria-label="Portfolio highlights" className="border-t border-indigo-200/15 bg-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-6 pb-16 pt-6 min-[440px]:grid-cols-2 sm:px-10 sm:pb-20 lg:grid-cols-4">
        {stats.map((highlight) => (
          <article key={highlight.title} className="rounded-xl border border-slate-600/65 bg-linear-to-br from-slate-900 to-slate-950 p-5 first:border-indigo-400/70 first:from-indigo-950 first:to-slate-900">
            <h2 className="text-lg font-bold leading-snug tracking-tight text-white">{highlight.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{highlight.detail}</p>
            {highlight.metrics && (
              <dl className="mt-4 flex flex-wrap gap-x-3 gap-y-2 border-t border-slate-500/50 pt-3">
                {highlight.metrics.map(({ label, value }) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-xs text-slate-300">{label}</dt>
                    <dd className="text-lg font-bold tabular-nums text-indigo-200">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

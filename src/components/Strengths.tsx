import { capabilities, strengths } from '../data/strengths'
import { Reveal } from './Reveal'
import { Skills } from './Skills'

export function Strengths() {
  return (
    <div className="portfolio-section px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <header className="technical-projects-header workflow-hero relative isolate overflow-hidden rounded-3xl border border-slate-700 bg-[#131d2e] p-6 text-white sm:p-10">
            <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Skills &amp; Strengths</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              How I combine product discovery, UX/UI craft, rapid AI-assisted prototyping, and healthcare operations to turn messy workflows into intuitive software.
            </p>
          </header>
        </Reveal>
        <section aria-labelledby="capabilities-title" className="mt-8">
          <h2 id="capabilities-title" className="mb-4 border-b border-slate-400/45 pb-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Capabilities &amp; Stack</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {capabilities.map(({ title, tags, copy }) => (
              <Reveal key={title}>
                <article className="h-full rounded-2xl border border-slate-300 bg-white/90 p-5 sm:p-6">
                  <h3 className="text-xl font-bold leading-tight text-navy">{title}</h3>
                  <ul aria-label="Skill tags" className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <li key={tag} className="max-w-full rounded-md border border-sky-900/20 bg-sky-50 px-2 py-1 font-mono text-[13px] font-semibold leading-snug text-slate-800">{tag}</li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-slate-200 pt-4 leading-relaxed text-ink">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section aria-labelledby="core-strengths-title" className="mt-8">
          <h2 id="core-strengths-title" className="mb-4 border-b border-slate-400/45 pb-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Core Strengths</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {strengths.map(({ title, copy }) => (
              <Reveal key={title}>
                <article className="h-full rounded-2xl border border-slate-300 bg-slate-50 p-5">
                  <h3 className="text-lg font-bold leading-snug text-navy">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <Skills />
      </div>
    </div>
  )
}

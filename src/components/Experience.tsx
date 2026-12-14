import { experienceSections } from '../data/experience'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <div className="portfolio-section px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <header className="technical-projects-header workflow-hero relative isolate overflow-hidden rounded-3xl border border-slate-700 bg-[#131d2e] p-6 text-white sm:p-10">
            <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Experience &amp; Leadership</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Frontline clinical operations, zero-to-one community building, and audience-driven creative strategy—bridging healthcare domain fluency with product thinking.
            </p>
          </header>
        </Reveal>
        {experienceSections.map(({ id, title, roles }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="mt-9 scroll-mt-32">
            <h2 id={`${id}-title`} className="mb-4 border-b border-slate-400/45 pb-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {roles.map((role) => (
                <Reveal key={role.id} className={role.fullWidth ? 'lg:col-span-2' : undefined}>
                  <article id={role.id} className={`h-full scroll-mt-32 rounded-2xl border border-slate-300 ${id === 'clinical-operations' && !role.fullWidth ? 'bg-slate-50 p-4 sm:p-5' : 'bg-white/90 p-5 sm:p-6'}`}>
                    <header className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-xl font-bold leading-tight text-navy sm:text-2xl">{role.organization}</h3>
                        <p className="mt-1 font-semibold text-slate-700">{role.title}</p>
                        <p className="mt-2 text-sm font-medium text-muted">{role.dates}</p>
                      </div>
                      {role.logo && (
                        <div className={`shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white ${role.id === 'coastal-well-woman' ? 'size-20 sm:size-24' : 'h-12 w-16 sm:w-20'}`}>
                          <img src={role.logo} alt="" loading="lazy" className={`size-full object-contain ${role.id === 'coastal-well-woman' ? 'scale-125' : 'p-1'}`} />
                        </div>
                      )}
                    </header>
                    <ul aria-label="Skills" className="mt-4 flex flex-wrap gap-1.5">
                      {role.tags.map((tag) => <li key={tag} className="rounded-md border border-sky-900/20 bg-sky-50 px-2 py-1 font-mono text-xs font-semibold text-slate-800">{tag}</li>)}
                    </ul>
                    <p className="mt-4 border-t border-slate-200 pt-4 leading-relaxed text-ink">
                      {role.description.split('**').map((part, index) => index % 2 ? <strong key={part}>{part}</strong> : part)}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

import { eatCleanBackground, eatCleanSteps, eatCleanWorkflowOverview } from '../data/eatclean'
import { photos } from '../data/photos'
import { AnnieNote } from './AnnieNote'
import { EatCleanDesignShowcase, EatCleanProblemMap } from './EatCleanVisuals'
import { EatCleanRoadmap } from './EatCleanRoadmap'
import { EatCleanScreens } from './EatCleanScreens'
import { Reveal } from './Reveal'

const figmaPrototypeUrl = 'https://gains-motor-55242775.figma.site/'

const caseStudySections = [
  ['introduction', 'Introduction'],
  ['workflow', 'Workflow'],
  ['figma', 'Figma Mobile Design'],
  ['roadmap', 'Roadmap'],
  ['testing', 'User Reviews & Testing'],
] as const

function WorkflowCopy({ blocks }: { blocks: readonly (string | readonly string[])[] }) {
  return (
    <div className="space-y-3 leading-relaxed text-ink">
      {blocks.map((block) => typeof block === 'string' ? (
        <p key={block}>{block}</p>
      ) : (
        <ul key={block[0]} className="list-disc space-y-2 pl-5">
          {block.map((item) => {
            const separator = item.indexOf(': ')
            return (
              <li key={item}>
                {separator === -1 ? item : <><strong>{item.slice(0, separator)}.</strong> {item.slice(separator + 2)}</>}
              </li>
            )
          })}
        </ul>
      ))}
    </div>
  )
}

export function EatClean({ subpage }: { subpage: string }) {
  const currentSection = caseStudySections.find(([id]) => id === subpage)?.[0] ?? 'introduction'

  return (
    <div>
      <p className="text-xl font-semibold text-ink">From a fitness goal to a weekly grocery list!</p>
      <nav aria-label="EatClean case study sections" className="mt-5 flex flex-wrap gap-2">
        {caseStudySections.map(([id, label]) => (
          <a
            key={id}
            href={`#/projects/eatclean/${id}`}
            aria-current={currentSection === id ? 'page' : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${currentSection === id ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:bg-sea-soft'}`}
          >
            {label}
          </a>
        ))}
      </nav>
      {currentSection === 'introduction' && (
        <section className="mt-8" aria-labelledby="eatclean-introduction">
          <Reveal from="rise" className="mb-6">
            <section className="workflow-hero relative isolate overflow-hidden rounded-3xl bg-[#112727] px-6 py-8 text-[#f7f6f0] sm:px-10 sm:py-10">
              <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
              <div className="relative">
                <h2 id="eatclean-introduction">
                  <span className="block text-lg font-semibold text-[#f8b69e] sm:text-xl">Introducing...</span>
                  <span className="mt-1 block text-[clamp(2.6rem,7vw,5rem)] font-black leading-none tracking-tight">EatClean!</span>
                </h2>
                <p className="mt-5 max-w-prose leading-7 text-[#eef5e8]">On a random Saturday, I took <strong>EatClean</strong> from a rough concept to a working web prototype built with <strong>HTML, CSS, and JavaScript</strong> using AI-assisted development, paired with a mobile prototype designed in <strong>Figma Make</strong>. Drawing from recipes I developed during my own weight-loss journey, I structured the product around three core weekly questions: <strong>What do I want to eat? Does it fit my goals? What do I actually need to buy?</strong></p>
                <a href="#/projects/eatclean/workflow" className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-[#f8b69e] px-5 py-3 font-extrabold text-[#352714] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#ffd3be] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8b69e] motion-reduce:transform-none">
                  View Workflow <span aria-hidden="true">→</span>
                </a>
              </div>
            </section>
          </Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-emerald-900/15 bg-[#f7f6f0] md:grid-cols-2">
            {eatCleanBackground.map(({ title, text }, index) => (
              <section
                key={title}
                className={index === 0
                  ? 'grid items-center border-b border-emerald-900/15 md:col-span-2 md:grid-cols-[1.15fr_1fr]'
                  : 'last:border-t last:border-emerald-900/15 md:last:border-t-0 md:last:border-l'}
              >
                <div className="p-5 sm:p-7 lg:p-8">
                  <h3 className="flex items-start gap-3 text-2xl font-bold tracking-tight text-[#1e3a2f]">
                    <span aria-hidden="true" className="mt-1.5 h-4 w-1 shrink-0 rounded-full bg-[#c85a32]" />
                    {title}
                  </h3>
                  <p className="mt-3 max-w-prose leading-7 text-ink">{text.split('**').map((part, segment) => segment % 2 ? <strong key={part}>{part}</strong> : part)}</p>
                </div>
                {index === 0 && (
                  <figure className="px-5 pb-5 sm:px-7 sm:pb-7 md:py-7 md:pl-0 lg:pr-8">
                    <img src={photos.food} alt="Annie’s food photos, including salmon poke, steak bowls, pasta, and fresh produce" className="w-full rounded-2xl border border-emerald-900/15" />
                  </figure>
                )}
              </section>
            ))}
          </div>
          <EatCleanProblemMap />
        </section>
      )}
      {currentSection === 'workflow' && (
        <section className="mt-8" aria-labelledby="workflow-title">
          <Reveal>
            <div className="workflow-hero relative isolate overflow-hidden rounded-3xl bg-[#112727] px-6 py-8 text-white sm:px-10 sm:py-10">
              <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
              <h2 id="workflow-title" className="relative text-4xl font-bold tracking-tight sm:text-5xl">Workflow</h2>
              <dl className="relative mt-6 grid gap-4 text-sm text-teal-50 sm:grid-cols-3">
                <div><dt className="font-mono font-bold text-teal-200">Role</dt><dd className="mt-1">Product design, product management, and frontend engineering</dd></div>
                <div><dt className="font-mono font-bold text-teal-200">Stack</dt><dd className="mt-1">HTML, CSS, JavaScript, browser storage, and AI-assisted development</dd></div>
                <div><dt className="font-mono font-bold text-teal-200">Deliverable</dt><dd className="mt-1">Interactive, mobile-first meal and grocery planning prototype</dd></div>
              </dl>
            </div>
          </Reveal>
          <div className="mt-5 rounded-2xl border border-emerald-900/15 bg-white/80 p-5 sm:p-7">
            <WorkflowCopy blocks={eatCleanWorkflowOverview} />
            <h3 className="mt-5 border-t border-emerald-900/15 pt-4 text-lg font-bold text-navy">Technical Architecture &amp; Tradeoffs</h3>
            <p className="mt-2 leading-relaxed text-ink">
              Built in HTML, CSS, and JavaScript with client-side <code>localStorage</code> persistence, EatClean validates full-day cumulative nutrition totals before rendering a week and maps aggregated recipe weights to retail package estimates. Keeping v1 client-side with sample retailer pricing let me ship and test the full constraint loop fast. A production version would add live store inventory APIs, user accounts, and server-side catalog management.
            </p>
          </div>
          <div className="mt-8 grid gap-7">
            {eatCleanSteps.map((step, index) => (
              <Reveal key={step.title}>
                <article className="rounded-3xl border border-emerald-900/15 bg-white shadow-sm">
                  <header className="flex items-start gap-3 rounded-t-3xl border-b border-emerald-900/10 bg-[#eef5ef] px-5 py-4 sm:px-7">
                    <span className="rounded-lg bg-[#154832] px-2.5 py-1 font-mono text-sm font-bold text-white" aria-label={`Step ${index + 1}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-navy sm:text-2xl">{step.title}</h3>
                  </header>
                  <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-7">
                    <div className="min-w-0">
                      <WorkflowCopy blocks={step.body} />
                      <div className="mt-5">
                        <AnnieNote note={step.note} pose={step.pose} alternate={index % 2 === 1} roadmap={step.pose === 'mischievous'} />
                      </div>
                    </div>
                    <div className="min-w-0 self-start lg:sticky lg:top-24">
                      <EatCleanScreens images={step.images} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {currentSection === 'roadmap' && <EatCleanRoadmap />}
      {currentSection === 'testing' && (
          <section className="portfolio-card mt-8 p-6">
            <h2 className="text-2xl font-bold text-navy">User Reviews &amp; Testing</h2>
            <p className="mt-3 text-muted">Testing notes and user feedback to come.</p>
          </section>
      )}
      {currentSection === 'figma' && (
        <section className="mt-8" aria-labelledby="eatclean-figma">
          <Reveal>
            <header className="workflow-hero relative isolate overflow-hidden rounded-3xl bg-[#112727] px-6 py-8 text-[#f7f6f0] sm:px-10 sm:py-10">
              <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
              <h2 id="eatclean-figma" className="relative text-4xl font-bold tracking-tight sm:text-5xl">Figma Mobile Design</h2>
              <p className="relative mt-3 max-w-prose leading-relaxed text-emerald-50">
                This work-in-progress mobile prototype shows what EatClean will look like. Some workflows are still in development.
              </p>
            </header>
          </Reveal>
          <div className="eatclean-mobile-layout my-5 grid items-center gap-5 rounded-3xl border border-emerald-900/15 bg-[#edf3e9] p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-7 lg:px-8">
            <section aria-labelledby="eatclean-mobile-process" className="mx-auto w-full min-w-0 max-w-xl rounded-2xl border border-emerald-900/15 bg-[#f7f6f0] p-4 sm:p-6">
              <h3 id="eatclean-mobile-process" className="text-2xl font-bold tracking-tight text-[#1e3a2f]">Design Process</h3>
              <ol className="mt-4 space-y-3 border-l-2 border-[#c85a32]/45 pl-4">
                <li>
                  <h4 className="font-bold text-[#1e3a2f]">Start with the working workflow</h4>
                  <p className="mt-1 leading-relaxed text-ink">I used the HTML prototype to define the steps the mobile design needed to support, from setting nutrition targets to reviewing a week of meals.</p>
                </li>
                <li>
                  <h4 className="font-bold text-[#1e3a2f]">Give each screen one main decision</h4>
                  <p className="mt-1 leading-relaxed text-ink">I used Figma Make to explore how short prompts, clear controls, and progressive disclosure could make the setup easier to follow on a phone.</p>
                </li>
                <li>
                  <h4 className="font-bold text-[#1e3a2f]">Make the plan easy to scan</h4>
                  <p className="mt-1 leading-relaxed text-ink">I used cards and a clear type hierarchy so nutrition targets and planned meals are easy to find at a glance.</p>
                </li>
              </ol>
            </section>
            <div className="mx-auto w-full max-w-[19rem] text-center">
              <div className="rounded-[1.85rem] border border-[#1e3a2f] bg-[#1e3a2f] p-1.5 shadow-lg">
                <iframe
                  src={figmaPrototypeUrl}
                  title="EatClean interactive mobile prototype"
                  loading="lazy"
                  className="block aspect-[9/18] w-full rounded-[1.4rem] bg-[#f7f6f0]"
                />
              </div>
              <a
                href={figmaPrototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-[#1e3a2f] underline underline-offset-4 hover:text-[#a74525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                Open prototype in a new tab <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <EatCleanDesignShowcase />
        </section>
      )}
    </div>
  )
}

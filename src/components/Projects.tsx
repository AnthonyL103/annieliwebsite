import { pitches } from '../data/pitches'
import { EatClean } from './EatClean'
import { PitchFeature } from './PitchFeature'
import { Reveal } from './Reveal'

const [eatClean, tebra, creatorPicks] = [
  {
    id: 'eatclean',
    name: 'EatClean',
    category: 'Interactive prototype',
    summary: 'A fitness meal planner that turns nutrition goals and a weekly budget into meals, a grocery list, and a cost breakdown.',
    color: 'border-emerald-300 bg-emerald-100 text-emerald-900',
  },
  {
    id: 'tebra',
    name: 'Tebra Patient Portal Activation',
    category: 'Healthcare workflow',
    summary: 'A proposed way for clinic teams to filter patients by portal activation status and send invitations in batches.',
    color: 'border-sky-300 bg-sky-100 text-sky-900',
  },
  {
    id: 'creator-picks',
    name: 'Wirecutter Creator Picks',
    category: 'Creator tools',
    summary: 'A concept for creators to publish firsthand product comparisons and share their favorite picks in one place.',
    color: 'border-fuchsia-300 bg-fuchsia-100 text-fuchsia-900',
  },
] as const

function ProjectBanner({ item, featured = false }: { item: typeof eatClean | typeof tebra | typeof creatorPicks; featured?: boolean }) {
  const figures = pitches.find(({ id }) => id === item.id)?.figures ?? []

  return (
    <article className={`project-banner relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border p-5 shadow-sm sm:p-7 ${item.color}`}>
      {item.id === 'eatclean' ? (
        <div aria-hidden="true" className="pointer-events-none relative order-last mt-5 h-32 w-40 self-center sm:absolute sm:right-10 sm:top-1/2 sm:mt-0 sm:w-48 sm:-translate-y-1/2 sm:scale-110 lg:right-16 lg:scale-125">
          <div className="absolute left-2 top-0 w-21 -rotate-9 rounded-2xl border-2 border-[#456241] bg-[#faf7ef] p-2 shadow-md">
            <div className="mx-auto mb-2 h-1 w-5 rounded-full bg-[#456241]" />
            <div className="rounded-lg bg-[#cfdfbc] p-1.5 text-[0.55rem] font-extrabold text-[#30482d]">Meal plan</div>
            <div className="mt-1.5 flex items-center gap-1">
              <div className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f5d5bf] text-xs">🥣</div>
              <div className="space-y-1"><div className="h-1 w-5 rounded-full bg-[#78a05e]" /><div className="h-1 w-4 rounded-full bg-[#cfdfbc]" /></div>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-[#d5aa44]/45" />
          </div>
          <div className="absolute right-1 top-8 w-23 rotate-10 rounded-xl border border-[#b7c6a6] bg-[#fffdf6] p-2 shadow-md">
            <p className="text-[0.55rem] font-extrabold text-[#30482d]">Grocery list</p>
            <div className="mt-1 flex items-center gap-1 text-[0.58rem] font-bold text-[#456241]">✓ <span className="h-1 w-9 rounded-full bg-[#cfdfbc]" /></div>
            <div className="flex items-center gap-1 text-[0.58rem] font-bold text-[#456241]">✓ <span className="h-1 w-7 rounded-full bg-[#cfdfbc]" /></div>
            <div className="mt-1 w-fit rounded-full bg-[#f5d5bf] px-1.5 py-0.5 text-[0.52rem] font-bold text-[#793a26]">Budget</div>
          </div>
          <span className="absolute right-4 top-0 text-xl text-[#987321]">✦</span>
        </div>
      ) : (
        <div aria-hidden="true" className="pointer-events-none relative order-last mt-5 h-32 w-56 max-w-full self-center">
          {figures.filter((_, index) => index === 0 || index === (item.id === 'tebra' ? 2 : 1)).map((figure, index) => (
            <div
              key={figure.src}
              className={`absolute w-[66%] rounded-lg border border-current/20 bg-white p-1.5 shadow-md ${index === 0 ? 'left-0 top-1 -rotate-8' : 'bottom-0 right-0 rotate-8'}`}
            >
              <img src={figure.src} alt="" loading="lazy" className="aspect-[16/9] w-full rounded object-cover object-top" />
            </div>
          ))}
          <span className="absolute right-2 top-0 text-xl">✦</span>
        </div>
      )}
      <p className="text-sm font-bold">{item.category}</p>
      <h3 className={`mt-2 font-extrabold tracking-tight text-navy ${featured ? 'text-3xl sm:pr-48 sm:text-5xl' : 'text-2xl'}`}>{item.name}</h3>
      <p className={`mb-5 mt-3 max-w-xl flex-1 leading-relaxed text-ink ${featured ? 'sm:max-w-[calc(100%-15rem)]' : ''}`}>{item.summary}</p>
      <a href={`#/projects/${item.id}`} className="w-fit rounded-full border border-current bg-white/85 px-4 py-2 text-sm font-extrabold shadow-[0_3px_0_currentColor] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
        See {item.name} <span aria-hidden="true">→</span>
      </a>
    </article>
  )
}

export function Projects({ projectId, subpage }: { projectId: string; subpage: string }) {
  const project = [eatClean, tebra, creatorPicks].find(({ id }) => id === projectId)
  const pitch = pitches.find(({ id }) => id === projectId)

  return (
    <section className={`portfolio-section pb-20 ${project ? 'pt-16' : 'projects-index pt-8 sm:pt-12'}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {project ? (
          <>
            <a href="#/projects" className="mb-5 inline-block font-semibold text-sea-deep underline underline-offset-4">
              ← All technical projects
            </a>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-6xl">{project.name}</h1>
              {project.id === 'eatclean' && (
                <a
                  href={`${import.meta.env.BASE_URL}demos/eatclean.html`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-800 bg-emerald-200 px-5 py-3 font-extrabold text-emerald-950 shadow-[0_4px_0_#166534] transition hover:-translate-y-0.5 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
                >
                  <span aria-hidden="true">✦</span> Try the EatClean demo <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <div className="mt-10">
              {pitch ? (
                <PitchFeature pitch={pitch} accent={pitch.id === 'tebra' ? 'sea' : 'coral'} />
              ) : <EatClean subpage={subpage} />}
            </div>
          </>
        ) : (
          <>
            <Reveal from="rise">
              <header className="projects-intro relative isolate overflow-hidden rounded-[2rem] border border-indigo-300/25 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
                <div className="projects-orbit" aria-hidden="true" />
                <h1 className="relative text-4xl font-extrabold tracking-tight sm:text-6xl">Technical Projects</h1>
                <p className="relative mt-4 max-w-xl text-base leading-relaxed text-indigo-100 sm:text-lg">
                  I build apps and prototype ideas for the tools people already use.
                </p>
              </header>
            </Reveal>
            <Reveal from="rise" delay={100} className="mt-7">
              <section aria-labelledby="original-apps" className="projects-shelf rounded-[1.75rem] p-3 sm:p-5">
                <h2 id="original-apps" className="mb-3 px-2 text-xl font-bold text-navy sm:text-2xl">Mobile Apps</h2>
                <ProjectBanner item={eatClean} featured />
              </section>
            </Reveal>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Reveal from="rise" delay={135} className="grid">
                <section aria-labelledby="workflow-improvements" className="projects-shelf grid grid-rows-[auto_1fr] rounded-[1.75rem] p-3 sm:p-5">
                  <h2 id="workflow-improvements" className="mb-3 px-2 text-xl font-bold text-navy sm:text-2xl">Workflow Improvements</h2>
                  <ProjectBanner item={tebra} />
                </section>
              </Reveal>
              <Reveal from="rise" delay={220} className="grid">
                <section aria-labelledby="independent-concepts" className="projects-shelf grid grid-rows-[auto_1fr] rounded-[1.75rem] p-3 sm:p-5">
                  <h2 id="independent-concepts" className="mb-3 px-2 text-xl font-bold text-navy sm:text-2xl">Independent Concepts</h2>
                  <ProjectBanner item={creatorPicks} />
                </section>
              </Reveal>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

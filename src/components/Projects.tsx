import { pitches } from '../data/pitches'
import { links } from '../data/profile'
import { EatClean } from './EatClean'
import { LinkPill } from './LinkPill'
import { PitchFeature } from './PitchFeature'

const projects = [
  {
    id: 'eatclean',
    name: 'EatClean',
    category: 'Interactive prototype',
    summary: 'A fitness meal planner that turns nutrition goals and a weekly budget into meals, a grocery list, and a cost breakdown.',
    color: 'border-emerald-400 bg-emerald-100',
  },
  {
    id: 'tebra',
    name: 'Tebra',
    category: 'Healthcare workflow',
    summary: 'A proposed way for clinic teams to filter patients by portal activation status and send invitations in batches.',
    color: 'border-sky-400 bg-sky-100',
  },
  {
    id: 'creator-picks',
    name: 'Wirecutter Creator Picks',
    category: 'Creator tools',
    summary: 'A concept for creators to publish firsthand product comparisons and share their favorite picks in one place.',
    color: 'border-violet-400 bg-violet-100',
  },
] as const

export function Projects({ projectId }: { projectId: string }) {
  const project = projects.find(({ id }) => id === projectId)
  const pitch = pitches.find(({ id }) => id === projectId)

  return (
    <section className="portfolio-section pb-24 pt-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {project ? (
          <>
            <a href="#/projects" className="mb-5 inline-block font-semibold text-sea-deep underline underline-offset-4">
              ← All projects
            </a>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-6xl">{project.name}</h1>
            <div className="mt-10">
              {pitch ? (
                <>
                  <PitchFeature pitch={pitch} accent={pitch.id === 'tebra' ? 'sea' : 'coral'} />
                  <div className="mt-10"><LinkPill link={links.pitchPortfolio} accent="gold" /></div>
                </>
              ) : <EatClean />}
            </div>
          </>
        ) : (
          <>
            <h1 className="text-5xl font-bold tracking-tight text-navy sm:text-7xl">Projects</h1>
            <p className="mt-5 text-xl text-ink">I’ve been working on several different projects.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {projects.map((item) => (
                <article key={item.id} className={`flex flex-col rounded-2xl border p-6 shadow-sm ${item.color}`}>
                  <p className="text-sm font-semibold text-muted">{item.category}</p>
                  <h2 className="mt-2 text-2xl font-bold text-navy">{item.name}</h2>
                  <p className="mb-6 mt-3 flex-1 leading-relaxed text-ink">{item.summary}</p>
                  <a href={`#/projects/${item.id}`} className="w-fit rounded-lg bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-sea-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                    See {item.name} <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

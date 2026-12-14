import { useState } from 'react'
import { photos } from '../data/photos'
import { pitches } from '../data/pitches'
import { EatClean } from './EatClean'
import { PitchFeature } from './PitchFeature'
import { Reveal } from './Reveal'

const projects = [
  {
    id: 'eatclean',
    name: 'EatClean',
    title: 'EatClean',
    section: 'Mobile Apps',
    filter: 'Mobile Apps',
    summary: 'A constraint-driven nutrition planner that turns fitness goals, food preferences, and a budget into a week of meals and a grocery list.',
    tags: ['Product Design', 'HTML/CSS/JS', 'localStorage', 'Figma Make'],
    action: 'Explore EatClean',
    preview: `${import.meta.env.BASE_URL}demos/eatclean-workflow/08b-Weekly-review.png`,
    alt: 'EatClean prototype showing a weekly meal plan and daily nutrition targets',
    tone: 'nutrition',
  },
  {
    id: 'tebra',
    name: 'Tebra Patient Portal Activation',
    title: 'Bulk Patient Portal Invitations (Tebra EHR)',
    section: 'Improved Workflows',
    filter: 'Health-Tech Workflows',
    summary: 'A clinic workflow proposal from my time at Coastal Well Woman, with batch invites, eligibility checks, and a review step before sending.',
    tags: ['Product Management', 'Healthcare IT', 'Workflow Design'],
    action: 'View Workflow Spec',
    preview: photos.pitchReview,
    alt: 'Tebra proposal mockup showing the review step for batch portal invitations',
    tone: 'health',
  },
  {
    id: 'creator-picks',
    name: 'Wirecutter Creator Picks',
    title: 'CreatorPicks',
    section: 'Independent Product Concept',
    filter: 'Product Concepts',
    summary: 'A hub for creator gear comparisons and curated picks, with My Reviews and My Product Favorites tabs and clear affiliate disclosures.',
    tags: ['Product Concept', 'UX Design', 'Creator Commerce'],
    action: 'View Product Spec',
    preview: photos.creatorReviews,
    alt: 'CreatorPicks mockup showing the creator profile and product reviews',
    tone: 'creator',
  },
] as const

const filters = ['All', ...projects.map(({ filter }) => filter)] as const

function ProjectsIndex() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const visibleProjects = projects.filter((project) => filter === 'All' || filter === project.filter)

  return (
    <>
      <Reveal>
        <header className="technical-projects-header relative isolate overflow-hidden rounded-3xl border border-slate-700/80 bg-[#131d2e] px-5 py-7 sm:px-8 sm:py-9">
          <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Technical Projects</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Product management and design case studies across nutrition, clinical workflows, and creator commerce.
          </p>
        </header>
      </Reveal>
      <div role="group" aria-label="Filter projects by category" className="my-5 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className="rounded-lg border border-slate-600 px-3.5 py-2 font-mono text-sm font-semibold text-slate-300 transition-colors hover:border-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-pressed:border-sky-300 aria-pressed:bg-sky-300/15 aria-pressed:text-sky-100"
          >
            {option}
          </button>
        ))}
      </div>
      <div className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((item, index) => (
          <Reveal key={item.id} delay={index * 85} className="min-w-0">
            <section className="technical-project-card relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#151e2d]" data-tone={item.tone} aria-labelledby={`category-${item.id}`}>
              <h2 id={`category-${item.id}`} className="flex min-h-15 items-center gap-2.5 px-4 py-3 text-lg font-bold leading-tight tracking-tight text-[var(--project-accent)]">
                <span aria-hidden="true" className="h-5 w-0.5 shrink-0 rounded-full bg-current" />
                {item.section}
              </h2>
              <div className="technical-project-preview overflow-hidden border-y border-slate-300/15 px-4 pt-3">
                <img src={item.preview} alt={item.alt} className="h-32 w-full rounded-t-lg border border-slate-200/25 bg-slate-800 object-cover object-top sm:h-36" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-xl font-bold leading-tight tracking-tight text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                <ul className="mb-4 mt-3 flex flex-wrap gap-1.5" aria-label="Project skills and tools">
                  {item.tags.map((tag) => (
                    <li key={tag} className="rounded-md border border-slate-600/80 bg-slate-900/65 px-2 py-1 font-mono text-[0.69rem] text-slate-200">{tag}</li>
                  ))}
                </ul>
                <a href={`#/projects/${item.id}`} className="mt-auto inline-flex min-h-10 w-fit items-center gap-2 rounded-lg border border-current/30 px-3 py-2 text-sm font-bold text-[var(--project-accent)] after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300">
                  {item.action} <span className="technical-project-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </>
  )
}

export function Projects({ projectId, subpage }: { projectId: string; subpage: string }) {
  const project = projects.find(({ id }) => id === projectId)
  const pitch = pitches.find(({ id }) => id === projectId)

  return (
    <section className={`portfolio-section pb-20 ${project ? 'pt-16' : 'projects-index min-h-[calc(100svh-5rem)] pt-8 sm:pt-10'}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {project ? (
          <>
            <a href="#/projects" className="mb-5 inline-block font-semibold text-sea-deep underline underline-offset-4">
              ← All technical projects
            </a>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-6xl">{pitch?.title ?? project.name}</h1>
              {project.id === 'eatclean' && (
                <a
                  href={`${import.meta.env.BASE_URL}demos/eatclean.html`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-try-html"
                >
                  <span>Try the HTML Prototype</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <div className="mt-10">
              {pitch ? (
                <PitchFeature pitch={pitch} />
              ) : <EatClean subpage={subpage} />}
            </div>
          </>
        ) : (
          <ProjectsIndex />
        )}
      </div>
    </section>
  )
}

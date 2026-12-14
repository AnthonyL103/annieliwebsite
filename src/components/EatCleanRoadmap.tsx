import { Reveal } from './Reveal'

const screenPath = `${import.meta.env.BASE_URL}demos/eatclean-workflow/`

function RoadmapScreen({ file, label }: { file: string; label: string }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-emerald-200/25 bg-[#122523]">
      <img src={screenPath + file} alt="" loading="lazy" className="h-20 w-full object-cover object-top sm:h-28" />
      <figcaption className="px-2 py-2 text-xs font-semibold text-emerald-50">{label}</figcaption>
    </figure>
  )
}

const phases = [
  {
    title: 'User-to-Plan Loop Optimization',
    description: 'Save a recipe midweek and queue it for the following week. The planner checks it against the user’s nutrition targets, exclusions, and budget, then includes its ingredients in the grocery list.',
    visual: (
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
        <div className="overflow-hidden rounded-xl border border-emerald-200/25 bg-[#122523]">
          <div className="grid grid-cols-2 gap-1.5 p-2.5" aria-hidden="true">
            {['#db987c', '#759e74', '#c8ae73', '#9bbb8a'].map((color) => (
              <div key={color} className="grid aspect-square place-items-center rounded-md" style={{ backgroundColor: color }}>
                <span className="rounded-full bg-[#142b25] px-1.5 py-0.5 text-[10px] font-bold text-white">Save ♡</span>
              </div>
            ))}
          </div>
          <p className="px-2 pb-2 text-xs font-semibold">Recipe board <span className="block font-normal text-emerald-100">Double-tap to save</span></p>
        </div>
        <span className="text-xl text-[#f8b69e]" aria-hidden="true">→</span>
        <div className="grid gap-2 sm:grid-cols-2">
          <RoadmapScreen file="14-Weekly-calendar.png" label="Next week’s calendar" />
          <RoadmapScreen file="12-What-to-buy.png" label="Expanded grocery list" />
        </div>
      </div>
    ),
  },
  {
    title: 'Flexible Planning Models & Duration Scaling',
    description: 'Explore one-time custom plans for people who want a defined planning window, and recurring subscriptions for people who want a fresh plan each week.',
    visual: (
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200/25 bg-[#122523] p-3">
          <p className="text-sm font-bold">Set-Duration Custom Orders</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#f8b69e] px-3 py-1 text-xs font-bold text-[#342017]">2 Weeks</span>
            <span className="rounded-full border border-emerald-200/45 px-3 py-1 text-xs font-bold">4 Weeks</span>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200/25 bg-[#122523] p-3">
          <p className="text-sm font-bold">Recurring Planning Subscriptions</p>
          <p className="mt-3 flex items-center gap-2 text-xs"><span className="rounded-full bg-emerald-200 px-2 py-0.5 text-lg leading-none text-emerald-950" aria-hidden="true">↻</span> Automatic weekly planning</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Last-Mile Fulfillment & Automated Ordering',
    description: 'Explore a retailer checkout integration that hands off the confirmed package quantities and estimated grocery costs, then lets the user schedule delivery.',
    visual: (
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <RoadmapScreen file="13-Cost-breakdown.png" label="Confirmed list & cost breakdown" />
        <span className="rounded-lg border border-[#f8b69e]/65 bg-[#352720] px-2 py-1 font-mono text-xs font-bold text-[#ffd3be]">API →</span>
        <div className="overflow-hidden rounded-xl border border-emerald-200/25 bg-[#122523]">
          <div className="roadmap-map grid h-20 place-items-center text-2xl sm:h-28" aria-hidden="true">🚚</div>
          <p className="px-2 py-2 text-xs font-semibold">Automated doorstep delivery</p>
        </div>
      </div>
    ),
  },
] as const

export function EatCleanRoadmap() {
  return (
    <section aria-labelledby="eatclean-roadmap" className="workflow-hero relative isolate mt-8 overflow-hidden rounded-3xl bg-slate-950 p-5 text-emerald-50 sm:p-9">
      <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
      <h2 id="eatclean-roadmap" className="max-w-3xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
        EatClean Future Roadmap &amp; Strategic Vision
      </h2>
      <p className="mt-3 max-w-prose text-emerald-100">Three proposed phases for taking EatClean beyond its single-week prototype.</p>
      <ol className="roadmap-timeline relative mt-7 space-y-5 border-l pl-4 sm:pl-7">
        {phases.map((phase, index) => (
          <li key={phase.title}>
            <Reveal>
              <article className="grid gap-4 rounded-2xl border border-emerald-200/25 bg-[#19362f] p-4 sm:p-5 lg:grid-cols-[1fr_1.25fr] lg:items-center">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#f8b69e]">Phase {index + 1}</p>
                  <h3 className="mt-1 text-xl font-bold leading-tight text-white">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-50">{phase.description}</p>
                </div>
                {phase.visual}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

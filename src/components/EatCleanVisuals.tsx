import { Reveal } from './Reveal'

const mapGroups = [
  { title: 'Inputs', items: ['TDEE & Biometrics', 'Favorite Recipes', 'Food Exclusions', 'Grocery Budget'] },
  { title: 'Planning workflow', items: ['What do I want to eat?', 'Does it fit my goals?', 'What do I actually need to buy?'] },
  { title: 'Outputs', items: ['7-Day Meal Plan', 'Retail Grocery List'] },
] as const

export function EatCleanProblemMap() {
  return (
    <Reveal className="mt-6">
      <figure className="workflow-hero relative isolate overflow-hidden rounded-3xl bg-slate-950 p-5 text-[#f7f6f0] sm:p-8">
        <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
        <figcaption className="mb-5 text-2xl font-bold">How EatClean builds a week</figcaption>
        <div className="grid gap-4 md:grid-cols-[1fr_1.3fr_1fr] md:gap-8">
          {mapGroups.map(({ title, items }, index) => (
            <div key={title} className="relative">
              <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-[#f8b69e]">{title}</h3>
              <ul className="grid gap-2">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2 rounded-lg border border-emerald-200/25 bg-[#1e3a2f] px-3 py-2.5 text-sm font-semibold">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#f8b69e] shadow-[0_0_8px_#f8b69e]" />
                    {item}
                  </li>
                ))}
              </ul>
              {index < mapGroups.length - 1 && (
                <span aria-hidden="true" className="mt-2 block text-center text-[#f8b69e] md:absolute md:top-1/2 md:-right-6 md:mt-0 md:-rotate-90">↓</span>
              )}
            </div>
          ))}
        </div>
      </figure>
    </Reveal>
  )
}

const swatches = [
  { name: 'Forest', color: '#1E3A2F' },
  { name: 'Terracotta', color: '#C85A32' },
  { name: 'Sage', color: '#DFE9DD' },
  { name: 'Cream', color: '#F7F6F0' },
] as const

export function EatCleanDesignShowcase() {
  return (
    <Reveal className="w-full">
      <section aria-labelledby="eatclean-design-system" className="grid gap-6 rounded-3xl border border-[#1e3a2f]/20 bg-[#eef3e9] p-5 text-[#1e3a2f] sm:p-7 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <h3 id="eatclean-design-system" className="font-serif text-3xl font-semibold tracking-tight">Design System &amp; Craft</h3>
          <p className="mt-3 leading-relaxed">I paired warm editorial display typography with a forest-green and terracotta palette to make nutrition planning feel inviting rather than clinical. Card-based layouts, clear visual hierarchy, and progressive disclosure keep multi-step inputs digestible on mobile screens.</p>
          <ul aria-label="EatClean color palette" className="mt-4 flex flex-wrap gap-3">
            {swatches.map(({ name, color }) => (
              <li key={name} className="text-xs font-semibold">
                <span className="mb-1 block h-8 w-full min-w-10 rounded-md border border-[#1e3a2f]/30" style={{ backgroundColor: color }} />
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold"><span className="font-serif">Editorial serif headings</span> · Clean sans-serif UI</p>
        </div>
        <div aria-label="Illustrative mobile layouts" className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="rounded-[1.25rem] border-[3px] border-[#1e3a2f] bg-[#f7f6f0] p-2.5 shadow-md sm:p-4">
            <h4 className="font-serif text-base font-bold sm:text-xl">Daily nutrition targets</h4>
            <ul className="mt-3 grid gap-1.5 text-xs font-semibold">
              {['Calories', 'Protein', 'Carbs', 'Fat', 'Fiber'].map((label, index) => (
                <li key={label} className="rounded-md bg-[#dfe9dd] px-2 py-1">
                  {label}
                  <div aria-hidden="true" className="mt-1 h-1 rounded-full bg-[#1e3a2f]/15"><div className="h-full rounded-full bg-[#1e3a2f]" style={{ width: `${80 - index * 9}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.25rem] border-[3px] border-[#1e3a2f] bg-[#f7f6f0] p-2.5 shadow-md sm:p-4">
            <h4 className="font-serif text-base font-bold sm:text-xl">Weekly meal plan</h4>
            <p className="mt-3 rounded-md bg-[#1e3a2f] px-2 py-1.5 text-xs font-bold text-white">Monday</p>
            <ul className="mt-2 grid gap-1.5 text-xs">
              {['Breakfast', 'Lunch', 'Dinner'].map((meal) => (
                <li key={meal} className="rounded-md border border-[#1e3a2f]/20 p-2 font-semibold"><span aria-hidden="true" className="mr-1.5 inline-block size-1.5 rounded-full bg-[#c85a32]" />{meal}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Reveal>
  )
}

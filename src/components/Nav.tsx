import { nav, profile } from '../data/profile'

export function Nav({ active }: { active: (typeof nav)[number]['id'] }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-950/95 text-white backdrop-blur">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center flex-wrap gap-1 px-3 py-2 sm:px-6 md:gap-2">
        <a href="#/top" className="mr-auto hidden shrink-0 pr-3 text-sm font-bold text-indigo-200 lg:block">
          {profile.name}
        </a>
        {nav.map(({ id, label }) => (
          <a
            key={id}
            href={`#/${id}`}
            aria-current={active === id ? 'page' : undefined}
            className={`shrink-0 rounded-md px-2.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-200 ${active === id ? 'bg-indigo-200/15 text-indigo-100' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

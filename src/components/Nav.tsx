import { nav, navIds, profile } from '../data/profile'
import { useScrollSpy } from '../hooks/useScrollSpy'

export function Nav() {
  const { active, progress } = useScrollSpy(navIds)

  return (
    <header className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-700 bg-slate-950/95 text-white backdrop-blur md:bottom-auto md:top-0 md:border-b md:border-t-0">
      <nav aria-label="Sections" className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-6 md:gap-2">
        <a href="#top" className="mr-auto hidden shrink-0 pr-3 text-sm font-bold text-indigo-200 lg:block">
          {profile.name}
        </a>
        {nav.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            className={`shrink-0 rounded-md px-2.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-200 ${active === id ? 'bg-indigo-200/15 text-indigo-100' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
          >
            {label}
          </a>
        ))}
      </nav>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-linear-to-r from-cyan-400 via-sky-300 to-indigo-400 md:bottom-0 md:top-auto" style={{ transform: `scaleX(${progress})` }} />
    </header>
  )
}

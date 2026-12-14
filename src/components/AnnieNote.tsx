import { useId, useState } from 'react'

type Note = readonly [opening: string, details?: string]

export function AnnieNote({ note, alternate, pose, roadmap }: { note: Note; alternate: boolean; pose: string; roadmap?: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const [opening, details] = note

  return (
    <div className={`ali-note flex gap-3 ${alternate ? 'ali-note-reversed flex-row-reverse items-end' : 'items-start'}`}>
      <div className={`ali-avatar annie-${pose}`} aria-hidden="true">
        <span className="ali-hair" />
        <span className="ali-shirt" />
        <span className="ali-face"><i /><b /></span>
        <span className="ali-fringe" />
        <span className="ali-sparkle">{pose === 'confused' ? '?!' : '✦'}</span>
        <span className="annie-prop" />
        <span className="annie-hand annie-hand-left" />
        <span className="annie-hand annie-hand-right" />
      </div>
      <div className="ali-bubble min-w-0 flex-1 rounded-3xl border-2 border-violet-300 bg-violet-50 p-4 text-navy shadow-lg shadow-violet-950/10">
        <p className="text-lg font-extrabold tracking-wider text-violet-800">Annie</p>
        <p className="mt-1 text-base font-bold leading-snug sm:text-lg">{opening}</p>
        {details && (
          <>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded(!expanded)}
              className="mt-2 rounded text-sm font-bold text-violet-800 underline underline-offset-4 focus-visible:outline-2"
            >
              {expanded ? 'See less' : 'See more'}
            </button>
            <div id={detailsId} hidden={!expanded} className="mt-3 text-sm leading-relaxed">
              <p>{details}</p>
              {roadmap && (
                <a href="#/projects/eatclean/roadmap" className="mt-2 inline-block font-bold text-violet-800 underline underline-offset-4">
                  View the Roadmap <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

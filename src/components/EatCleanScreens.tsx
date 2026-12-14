import { useLayoutEffect, useRef, useState } from 'react'

// These captures have unused canvas below the app controls.
const contentHeights: Readonly<Partial<Record<string, number>>> = {
  '01-Starting-point.png': 630,
  '02-Maintenance-and-goal.png': 548,
  '03-Carbohydrate-preference.png': 495,
  '04-Daily-nutrition-targets.png': 557,
  '05a-Unrecognized-ingredient.png': 675,
  '05b-Allergy-exclusions.png': 615,
  '07-Store-and-budget.png': 565,
  '08a-No-week-within-budget.png': 625,
}

export function EatCleanScreens({ images }: { images: readonly (readonly [string, string])[] }) {
  const [index, setIndex] = useState(0)
  const [canScroll, setCanScroll] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const screenshot = useRef<HTMLDivElement>(null)
  const [filename, caption] = images[index]
  const source = `${import.meta.env.BASE_URL}demos/eatclean-workflow/${filename}`
  const contentHeight = contentHeights[filename]

  useLayoutEffect(() => {
    const frame = viewport.current
    const content = screenshot.current
    if (!frame || !content) return

    const measure = () => setCanScroll(frame.scrollHeight > frame.clientHeight)
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    observer.observe(content)
    measure()
    return () => observer.disconnect()
  }, [filename])

  function showScreen(next: number) {
    setIndex(next)
    viewport.current?.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-emerald-900/20 bg-[#f7faf7] shadow-sm">
      <figcaption>
        {images.length > 1 && (
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 border-b border-emerald-900/10 bg-[#e6f0e9] p-2 text-xs font-bold text-emerald-950">
            <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => showScreen(index - 1)} className="justify-self-start rounded-md border border-emerald-900/25 bg-white px-2 py-2 hover:bg-emerald-50 disabled:opacity-40">← Previous</button>
            <span>Photo {index + 1} of {images.length}</span>
            <button type="button" disabled={index === images.length - 1} onClick={() => showScreen(index + 1)} className="justify-self-end rounded-md bg-[#154832] px-2 py-2 text-white hover:bg-emerald-800 disabled:opacity-40">Next photo →</button>
          </div>
        )}
        <p aria-live="polite" className="px-3 py-2.5 text-sm font-bold text-navy">{caption}</p>
      </figcaption>
      <div ref={viewport} tabIndex={canScroll ? 0 : undefined} role="region" aria-label={`Screenshot: ${caption}`} className="max-h-[min(30rem,62svh)] overflow-y-auto border-y border-navy/10 bg-[#f5f2e9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-600">
        <div ref={screenshot} className="overflow-hidden" style={contentHeight ? { aspectRatio: `960 / ${contentHeight}` } : undefined}>
          <img key={filename} loading="lazy" src={source} alt={caption} className="workflow-screen block w-full" />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs text-muted">
        {canScroll && <span>Scroll for more</span>}
        <a href={source} target="_blank" rel="noopener noreferrer" className="ml-auto font-bold text-sea-deep underline underline-offset-2">Open full screenshot ↗</a>
      </div>
    </figure>
  )
}

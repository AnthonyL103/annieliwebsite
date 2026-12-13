import { useLayoutEffect, useRef, useState } from 'react'

// These captures have unused canvas below the app controls.
const contentHeights: Readonly<Record<number, number>> = {
  2: 630, 3: 548, 4: 495, 5: 557, 6: 615, 7: 675, 9: 565, 11: 625,
}

export function EatCleanScreens({ images }: { images: readonly (readonly [number, string])[] }) {
  const [index, setIndex] = useState(0)
  const [canScroll, setCanScroll] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const screenshot = useRef<HTMLDivElement>(null)
  const [page, caption] = images[index]
  const source = `${import.meta.env.BASE_URL}demos/eatclean-workflow/${page}.jpg`
  const contentHeight = contentHeights[page]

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
  }, [page])

  function showScreen(next: number) {
    setIndex(next)
    viewport.current?.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-navy/15 bg-white">
      <figcaption>
        {images.length > 1 && (
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 border-b border-violet-200 bg-violet-100 p-2 text-xs font-bold text-violet-950">
            <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => showScreen(index - 1)} className="justify-self-start rounded-md border border-violet-300 bg-white px-2 py-2 hover:bg-violet-50 disabled:opacity-40">← Previous</button>
            <span>Photo {index + 1} of {images.length}</span>
            <button type="button" disabled={index === images.length - 1} onClick={() => showScreen(index + 1)} className="justify-self-end rounded-md bg-violet-800 px-2 py-2 text-white hover:bg-violet-700 disabled:opacity-40">Next photo →</button>
          </div>
        )}
        <p aria-live="polite" className="px-3 py-2.5 text-sm font-bold text-navy">{caption}</p>
      </figcaption>
      <div ref={viewport} tabIndex={canScroll ? 0 : undefined} role="region" aria-label={`Screenshot: ${caption}`} className="h-72 overflow-y-auto border-y border-navy/10 bg-[#f5f2e9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-600 sm:h-80">
        <div ref={screenshot} className="overflow-hidden" style={contentHeight ? { aspectRatio: `960 / ${contentHeight}` } : undefined}>
          <img loading="lazy" src={source} alt={caption} className="block w-full" />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs text-muted">
        {canScroll && <span>Scroll for more</span>}
        <a href={source} target="_blank" rel="noopener noreferrer" className="ml-auto font-bold text-sea-deep underline underline-offset-2">Open full screenshot ↗</a>
      </div>
    </figure>
  )
}

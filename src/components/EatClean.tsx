import { useEffect, useRef, useState } from 'react'
import { eatCleanBackground, eatCleanSteps } from '../data/eatclean'
import { photos } from '../data/photos'
import { AnnieNote } from './AnnieNote'
import { EatCleanScreens } from './EatCleanScreens'
import { Reveal } from './Reveal'

const figmaPrototypeUrl = 'https://gains-motor-55242775.figma.site/'

const caseStudySections = [
  ['background', 'Background'],
  ['workflow', 'Workflow'],
  ['figma', 'Figma Mobile Design'],
  ['testing', 'User Reviews & Testing'],
] as const

export function EatClean({ subpage }: { subpage: string }) {
  const currentSection = caseStudySections.find(([id]) => id === subpage)?.[0] ?? 'background'
  const workflow = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState<number | null>(null)

  useEffect(() => {
    if (currentSection !== 'workflow') return
    const steps = Array.from(workflow.current?.querySelectorAll('article[data-step]') ?? [])
    let frame = 0
    const update = () => {
      const readingLine = window.innerHeight * 0.45
      const index = steps.findIndex((step) => {
        const { top, bottom } = step.getBoundingClientRect()
        return top <= readingLine && bottom > readingLine
      })
      setActiveStep(index < 0 ? null : index)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [currentSection])

  return (
    <div>
      <p className="text-xl font-semibold text-ink">From a fitness goal to a weekly grocery list!</p>
      <nav aria-label="EatClean case study sections" className="mt-5 flex flex-wrap gap-2">
        {caseStudySections.map(([id, label]) => (
          <a
            key={id}
            href={`#/projects/eatclean/${id}`}
            aria-current={currentSection === id ? 'page' : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${currentSection === id ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:bg-sea-soft'}`}
          >
            {label}
          </a>
        ))}
      </nav>
      {currentSection === 'background' && (
        <section className="mt-8" aria-labelledby="eatclean-background">
          <h2 id="eatclean-background" className="mb-4 text-3xl font-extrabold tracking-tight text-emerald-950">Background &amp; Inspiration</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {eatCleanBackground.slice(0, -1).map(({ title, text, icon }, index) => (
              <section
                key={title}
                className={`overflow-hidden rounded-[1.75rem] border shadow-sm ${index === 0 ? 'border-[#c5d3be] bg-[#e8efe2] md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]' : 'border-emerald-900/15 bg-[#fffaf0]'}`}
              >
                <div className="p-5 sm:p-7">
                  <h3 className={`flex items-start justify-between gap-4 text-2xl font-extrabold tracking-tight text-emerald-950 ${index === 0 ? 'sm:text-3xl' : ''}`}>
                    <span>{title}</span>
                    {index === 0 ? (
                      <span aria-hidden="true" className="relative grid size-12 shrink-0 -rotate-6 place-items-center rounded-full border border-[#c5d3be] bg-[#f8fbf4]">
                        <span className="absolute left-4 top-2 h-2.5 w-1.5 rotate-[-24deg] rounded-full bg-[#6f9877]" />
                        <span className="absolute right-3 top-2.5 h-2.5 w-1.5 rotate-[27deg] rounded-full bg-[#8ab089]" />
                        <span className="absolute right-1.5 top-0.5 text-xs text-[#537759]">✦</span>
                        <span className="mt-2 h-3.5 w-7 rounded-b-full rounded-t-sm border border-[#72947c] bg-[#a8c5ab] shadow-[0_2px_0_#d7e4d2]" />
                      </span>
                    ) : (
                      <span aria-hidden="true" className="grid size-11 shrink-0 rotate-6 place-items-center rounded-2xl border border-emerald-900/15 bg-[#b9db9f] text-xl shadow-sm">
                        {icon}
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 max-w-prose leading-7 text-ink">{text}</p>
                </div>
                {index === 0 && (
                  <div className="flex items-center bg-[#e8efe2] p-4 sm:p-5 md:pl-0">
                    <img src={photos.food} alt="Annie’s food photos, including salmon poke, steak bowls, pasta, and fresh produce" className="w-full rounded-2xl border-4 border-[#f9fbf6] shadow-md" />
                  </div>
                )}
              </section>
            ))}
            <Reveal from="rise" className="md:col-span-2">
              <section className="eatclean-reveal relative overflow-hidden rounded-[1.75rem] border border-emerald-900 bg-[#19352b] px-6 py-9 text-[#fff7e9] shadow-md sm:px-10 sm:py-12">
                <div className="relative z-10">
                  <h3>
                    <span className="block text-lg font-semibold italic text-[#d5e7bf] sm:text-xl">Enter.....</span>
                    <span className="mt-1 block text-[clamp(2.6rem,8vw,6rem)] font-black leading-none tracking-tight">EatClean!!!</span>
                  </h3>
                  <p className="mt-5 max-w-prose leading-7 text-[#eef5e8]">{eatCleanBackground.at(-1)?.text}</p>
                  <a href="#/projects/eatclean/workflow" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f8ce8f] px-5 py-3 font-extrabold text-[#352714] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#ffe0ac] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8ce8f] motion-reduce:transform-none">
                    View Workflow <span aria-hidden="true">→</span>
                  </a>
                </div>
                <span aria-hidden="true" className="pointer-events-none absolute right-6 top-4 rotate-12 text-6xl text-[#f8ce8f]/30 sm:right-12 sm:text-8xl">✦</span>
              </section>
            </Reveal>
          </div>
        </section>
      )}
      {currentSection === 'workflow' && (
        <section ref={workflow} className="mt-8">
          <h2 className="mb-6 text-3xl font-bold text-navy">Workflow</h2>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div className="grid min-w-0 gap-6">
              {eatCleanSteps.map((step, index) => (
                <article data-step={index} key={step.title} className="portfolio-card p-5 sm:p-7">
                  <h3 className="text-2xl font-bold text-navy">{index + 1}. {step.title}</h3>
                  <div className="mt-4 grid items-start gap-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                    <div className="space-y-3">
                      {step.body.map((paragraph) => <p key={paragraph} className="leading-relaxed text-ink">{paragraph}</p>)}
                    </div>
                    <EatCleanScreens images={step.images} />
                  </div>
                  <div className="mt-5 lg:hidden"><AnnieNote note={step.note} pose={step.pose} alternate={index % 2 === 1} /></div>
                </article>
              ))}
            </div>
            <aside aria-label="Annie’s design notes" className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
              {activeStep !== null && (
                <div style={{ paddingTop: `clamp(${activeStep * 16}px, ${activeStep * 4.5}vh, ${activeStep * 38}px)` }}>
                  <AnnieNote key={activeStep} note={eatCleanSteps[activeStep].note} pose={eatCleanSteps[activeStep].pose} alternate={activeStep % 2 === 1} />
                </div>
              )}
            </aside>
          </div>
        </section>
      )}
      {currentSection === 'testing' && (
          <section className="portfolio-card mt-8 p-6">
            <h2 className="text-2xl font-bold text-navy">User Reviews &amp; Testing</h2>
            <p className="mt-3 text-muted">Testing notes and user feedback to come.</p>
          </section>
      )}
      {currentSection === 'figma' && (
        <section className="portfolio-card mt-8 flex flex-col items-center gap-6 p-4 sm:gap-8 sm:p-8">
          <div className="max-w-xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Figma Mobile Design</h2>
            <p className="mt-3 max-w-prose leading-relaxed text-ink">
              This work-in-progress mobile prototype shows what EatClean will look like. Some workflows are still in development.
            </p>
          </div>
          <div className="mx-auto w-full max-w-[25rem] text-center">
            <div className="rounded-[2rem] border border-slate-700 bg-slate-900 p-2 shadow-lg">
              <iframe
                src={figmaPrototypeUrl}
                title="EatClean interactive mobile prototype"
                loading="lazy"
                className="block h-[clamp(27rem,78svh,49rem)] w-full rounded-[1.5rem] bg-white"
              />
            </div>
            <a
              href={figmaPrototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-muted underline underline-offset-4 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              Open prototype in a new tab <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      )}
    </div>
  )
}

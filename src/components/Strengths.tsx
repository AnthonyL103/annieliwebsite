import { links } from '../data/profile'
import { strengths } from '../data/strengths'
import { Mark } from './Mark'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Strengths() {
  return (
    <section id="strengths" className="portfolio-section relative pb-28 pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle
          eyebrow="Strengths"
          accent="sea"
          title={
            <>
              What makes me a <Mark delay={500}>strong candidate</Mark>
            </>
          }
          subtitle="How I work with people, solve problems, and make things."
        />

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-indigo-300/40 bg-linear-to-br from-slate-950 to-indigo-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-xl font-bold">Why I’m moving from healthcare into tech</h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
              How working in a women’s health practice led me to design my first product pitch.
            </p>
          </div>
          <a
            href={links.personalLetter.href}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start rounded-lg bg-indigo-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200 sm:self-auto"
          >
            Read my personal letter
          </a>
        </div>

        <article className="mt-8 flex flex-col gap-5 rounded-2xl border border-emerald-800/20 bg-[#ddeddb] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-emerald-950">From Idea to Prototype</h3>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink">
              EatClean started with friends asking what I ate. I turned that question into a working meal planner by mapping the user flow, building it with HTML, CSS, and JavaScript, and designing a mobile prototype in Figma Make. At the clinic, one repetitive task led me to mock up a faster way to send patient portal invitations in Tebra. I take small problems seriously enough to build something people can see, try, or give feedback on.
            </p>
          </div>
          <a href="#/projects" className="shrink-0 self-start rounded-full bg-emerald-950 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 sm:self-auto">
            See my projects <span aria-hidden="true">→</span>
          </a>
        </article>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {strengths.map((strength, index) => (
            <Reveal key={strength.id} from="rise" delay={index * 110}>
              <article className="portfolio-card h-full p-7">
                <h3 className="font-display text-xl font-semibold leading-snug text-navy">{strength.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">{strength.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

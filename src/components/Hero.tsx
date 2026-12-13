import portrait from '../assets/photos/annie-portrait.jpg'
import { links, profile } from '../data/profile'

export function Hero() {
  return (
    <section id="top" className="intro-hero text-slate-100">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-14 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-200 sm:text-sm">
            {profile.school} · {profile.location}
          </p>
          <h1 className="mt-5 text-[clamp(4rem,10vw,8rem)] font-bold leading-[0.9] tracking-[-0.07em] text-white">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-xl text-2xl font-semibold leading-tight tracking-tight text-indigo-200 sm:text-4xl">
            I turn everyday friction into product ideas.
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            I got interested in product management while working at a women’s health clinic. Sending a simple portal invitation meant opening patient charts one by one, so I designed a faster workflow. With EatClean, I took an idea from my own kitchen and built a working prototype. I want to work on products where I can understand how people do things today, build a better option, and see whether it actually helps.
          </p>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-300">
            I also serve on the board and lead social media for Project CARE, and I make fitness and nutrition videos on TikTok.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#/projects" className="rounded-lg bg-indigo-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200">
              View projects
            </a>
            <a href="#/contact" className="rounded-lg border border-slate-500 px-5 py-3 text-sm font-bold text-white transition hover:border-slate-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200">
              Get in touch
            </a>
            <a href={links.resume.href} target="_blank" rel="noopener noreferrer" className="px-2 py-3 text-sm font-semibold text-sky-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-indigo-200">
              Résumé
            </a>
          </div>
        </div>

        <div className="intro-portrait w-full max-w-md rounded-[1.2rem] p-px shadow-[0_0_75px_#6487f042]">
          <img
            src={portrait}
            alt="Portrait of Annie Li at dusk"
            className="aspect-[4/5] w-full rounded-[1.15rem] object-cover object-top"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}

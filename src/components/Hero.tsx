import { photos } from '../data/photos'
import { links, profile } from '../data/profile'

export function Hero() {
  return (
    <section id="top" className="intro-hero text-slate-100">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-14 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pr-24">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-200 sm:text-sm">
            {profile.school} · {profile.location}
          </p>
          <h1 className="mt-5 text-[clamp(4rem,10vw,8rem)] font-bold leading-[0.9] tracking-[-0.07em] text-white">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-xl text-2xl font-semibold leading-tight tracking-tight text-indigo-200 sm:text-4xl">
            Content creation, product ideas, and healthcare operations.
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            I study biology at UCSB, create fitness and nutrition content on TikTok, and manage day-to-day operations at a women’s health clinic.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#pitches" className="rounded-lg bg-indigo-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200">
              View product pitches
            </a>
            <a href="#contact" className="rounded-lg border border-slate-500 px-5 py-3 text-sm font-bold text-white transition hover:border-slate-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200">
              Get in touch
            </a>
            <a href={links.resume.href} target="_blank" rel="noopener noreferrer" className="px-2 py-3 text-sm font-semibold text-sky-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-indigo-200">
              Résumé
            </a>
          </div>
        </div>

        <img
          src={photos.annieSunset}
          alt="Annie smiling at the beach at sunset"
          className="aspect-[5/4] w-full max-w-md rounded-2xl border border-slate-500/50 object-cover object-[50%_30%] shadow-2xl shadow-slate-950/55 lg:aspect-[4/5]"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}

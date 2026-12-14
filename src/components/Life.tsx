import sunsetOne from '../assets/photos/devs-beach-sunset-1.jpg'
import sunsetTwo from '../assets/photos/devs-beach-sunset-2.jpg'
import { life, moments } from '../data/life'
import { LinkPill } from './LinkPill'
import { AnnieNote } from './AnnieNote'
import { Reveal } from './Reveal'

export function Life() {
  return (
    <section id="life" className="portfolio-section px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <header className="life-hero relative isolate grid items-center gap-6 overflow-hidden rounded-3xl border border-indigo-300/40 bg-[#252443] p-6 text-white sm:p-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Outside of Work</h1>
              <p className="mt-3 max-w-prose text-lg text-indigo-100">What recharges me when I’m off the clock—coastal air, lifting heavy, good food, and the people and places around Santa Barbara that keep me grounded.</p>
            </div>
            <AnnieNote pose="mischievous" alternate={false} note={["I’m all about life/work balance. Life gets first billing. Let me show you who I am behind the scenes!"]} />
          </header>
        </Reveal>
        <div className="mt-7 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {life.map(({ id, tag, title, copy, image, alt, position, link }) => (
            <Reveal key={id} className={id === 'family' ? 'sm:col-span-2 lg:col-span-3' : undefined}>
              <article id={id} className="h-full scroll-mt-32 rounded-2xl border border-orange-900/15 bg-[#fffaf3] p-2.5">
                <figure className={id === 'family' ? 'grid items-center gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-5' : undefined}>
                  <img src={image} alt={alt} loading="lazy" style={{ objectPosition: position }} className={`block w-full rounded-xl border border-orange-900/15 object-cover ${id === 'family' ? 'aspect-[16/10] md:max-h-60' : 'aspect-[4/3]'}`} />
                  <figcaption className="p-3">
                    <span className="inline-flex rounded-full border border-orange-900/15 bg-[#f7e4d7] px-2.5 py-1 text-xs font-semibold text-[#783a2a]">{tag}</span>
                    <h2 className="mt-2 text-xl font-bold tracking-tight text-navy">{title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{copy}</p>
                    {link && <div className="mt-3"><LinkPill link={link} accent="navy" /></div>}
                  </figcaption>
                </figure>
              </article>
            </Reveal>
          ))}
        </div>
        <section className="mt-8" aria-labelledby="life-sunsets">
          <h2 id="life-sunsets" className="mb-4 text-2xl font-bold tracking-tight text-navy">Fun fact: I love sunsets</h2>
          <div className="grid items-start gap-4 md:grid-cols-2">
            <Reveal>
              <figure className="rounded-2xl border border-orange-900/15 bg-[#fffaf3] p-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <img src={sunsetOne} alt="Sunset over the ocean at Dev’s Beach" className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
                  <img src={sunsetTwo} alt="Another view of the sunset from Dev’s Beach" className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
                </div>
                <figcaption className="p-2 text-sm font-medium text-ink">Sunset from Dev’s Beach near my house</figcaption>
              </figure>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {moments.map(({ src, alt, caption }) => (
                <Reveal key={src}>
                  <figure className="rounded-2xl border border-orange-900/15 bg-[#fffaf3] p-2.5">
                    <img src={src} alt={alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
                    <figcaption className="p-2 text-sm leading-relaxed text-ink">{caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}

import { service } from '../data/service'
import { accentStyles } from '../lib/accents'
import { LinkPill } from './LinkPill'
import { SectionTitle } from './SectionTitle'

export function Service() {
  return (
    <section id="service" className="portfolio-section portfolio-section-tinted py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionTitle align="left" eyebrow="Leadership & volunteering" accent="coral" title="Showing up for my community" />
        <div className="mt-8 grid gap-4">
          {service.map((item) => (
            <article id={item.id} key={item.id} className="portfolio-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  className={`h-24 w-32 shrink-0 rounded-lg border border-ink/10 ${item.imageFit === 'contain' ? 'bg-white object-contain p-2' : 'object-cover'}`}
                  style={{ objectPosition: item.imagePos }}
                  loading="lazy"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className={`text-sm font-semibold ${accentStyles[item.accent].text}`}>{item.org}</p>
                <h3 className="mt-1 text-xl font-bold text-navy">{item.title}</h3>
                {item.meta && <p className="mt-1 text-sm font-semibold text-muted">{item.meta}</p>}
                <p className="mt-2 leading-relaxed text-ink">{item.text}</p>
                {item.link && <div className="mt-3"><LinkPill link={item.link} accent={item.accent} /></div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

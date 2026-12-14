import { links, profile } from '../data/profile'
import { Reveal } from './Reveal'

const contactLinks = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}`, action: 'Send email', external: false },
  { label: 'LinkedIn', text: 'annieli0183', href: links.linkedin.href, action: 'View profile', external: true },
  { label: 'Student Email', text: profile.schoolEmail, href: `mailto:${profile.schoolEmail}`, action: 'Send student email', external: false },
] as const

export function Contact() {
  return (
    <section id="contact" className="intro-hero flex w-full flex-1 flex-col px-5 text-slate-100 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center py-10 sm:py-16">
        <Reveal>
          <header className="technical-projects-header workflow-hero relative isolate overflow-hidden rounded-3xl border border-slate-600/80 bg-[#131d2e] px-6 py-8 sm:px-9 sm:py-10">
            <div className="workflow-circuit" aria-hidden="true"><span /><span /><span /></div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Let’s connect</h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
              I’d love to hear from you about internships, collaborations, or projects you’re working on.
            </p>
          </header>
        </Reveal>
        <ul aria-label="Contact options" className="mt-5 grid gap-3 md:grid-cols-3">
          {contactLinks.map(({ label, text, href, action, external }, index) => (
            <li key={label} className="min-w-0">
              <Reveal delay={index * 65} className="h-full">
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="technical-project-card flex h-full min-w-0 flex-col rounded-2xl border bg-[#151e2d] p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:p-5"
                  data-tone="health"
                >
                  <span className="flex items-center gap-2 font-mono text-sm font-bold text-sky-200">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#7dd3fc]" />{label}
                  </span>
                  <span className="mt-2 block break-words text-lg font-semibold leading-snug text-white sm:text-xl">{text}</span>
                  <span className="mt-4 flex items-center justify-between gap-2 border-t border-slate-600/70 pt-3 font-mono text-sm font-semibold text-sky-100">
                    {action}
                    <span className="technical-project-arrow grid size-7 shrink-0 place-items-center rounded-md border border-sky-200/30 bg-sky-200/10 text-base" aria-hidden="true">{external ? '↗' : '→'}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto w-full max-w-5xl border-t border-indigo-300/25 py-5 text-sm text-slate-300">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
    </section>
  )
}

import { links, profile } from '../data/profile'

const phoneHref = `tel:+1${profile.phone.replace(/\D/g, '')}`

type ContactLink = {
  label: string
  text: string
  href: string
  icon: string
  color: string
  external?: boolean
}

const contactLinks: readonly ContactLink[] = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}`, icon: '✉', color: 'bg-violet-200 text-violet-950' },
  { label: 'Student Email', text: profile.schoolEmail, href: `mailto:${profile.schoolEmail}`, icon: '✎', color: 'bg-sky-200 text-sky-950' },
  { label: 'Phone', text: profile.phone, href: phoneHref, icon: '☎', color: 'bg-emerald-200 text-emerald-950' },
  { label: 'LinkedIn', text: 'annieli0183', href: links.linkedin.href, icon: 'in', color: 'bg-indigo-200 text-indigo-950', external: true },
]

export function Contact() {
  return (
    <section id="contact" className="intro-hero flex w-full flex-1 flex-col px-5 text-slate-100 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center py-12 sm:py-20">
        <div className="text-center">
          <span aria-hidden="true" className="mx-auto mb-5 grid size-14 -rotate-6 place-items-center rounded-2xl border border-indigo-200 bg-indigo-100 text-3xl text-indigo-950 shadow-lg">✉</span>
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">Let’s connect</h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-slate-200 sm:text-xl">
            I’d love to hear from you about internships, collaborations, or projects you’re working on.
          </p>
        </div>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2">
          {contactLinks.map(({ label, text, href, icon, color, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="flex h-full min-w-0 items-center gap-4 rounded-2xl border border-indigo-200/35 bg-slate-900/80 p-5 transition hover:border-indigo-100 hover:bg-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200 sm:p-6"
              >
                <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-xl text-2xl sm:size-14 font-extrabold ${color}`}>{icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold text-white sm:text-xl">{label}</span>
                  <span className="mt-1 block break-words text-[clamp(1.0625rem,2.2vw,1.5rem)] font-semibold leading-snug text-indigo-100">{text}</span>
                </span>
                {external && <span aria-hidden="true" className="shrink-0 text-indigo-200">↗</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mx-auto w-full max-w-5xl border-t border-indigo-300/25 py-5 text-center text-sm text-slate-300">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
    </section>
  )
}

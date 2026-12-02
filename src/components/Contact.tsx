import { links, profile } from '../data/profile'

const phoneHref = `tel:+1${profile.phone.replace(/\D/g, '')}`

type Line = { label: string; text: string; href: string; external?: boolean }

const lines: readonly Line[] = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  { label: 'School', text: profile.schoolEmail, href: `mailto:${profile.schoolEmail}` },
  { label: 'Phone', text: profile.phone, href: phoneHref },
  { label: 'LinkedIn', text: 'annieli0183', href: links.linkedin.href, external: true },
  { label: 'Resume', text: 'Read my resume', href: links.resume.href, external: true },
  { label: 'Letter', text: 'Read my personal letter', href: links.personalLetter.href, external: true },
]

export function Contact() {
  return (
    <section id="contact" className="intro-hero px-6 pb-28 pt-20 text-slate-100 sm:px-10 md:pb-16">
      <div className="mx-auto grid max-w-6xl gap-9 md:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Let’s connect</h2>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-slate-300">
            I’d love to hear from you about internships, collaborations, or projects you’re working on.
          </p>
        </div>
        <ul className="overflow-hidden rounded-xl border border-indigo-300/25 bg-slate-950/60">
          {lines.map(({ label, text, href, external }) => (
            <li key={label} className="border-b border-slate-700/70 last:border-b-0">
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid grid-cols-[4.5rem_1fr] gap-3 px-4 py-3 text-sm transition-colors hover:bg-indigo-300/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-200"
              >
                <span className="font-semibold text-slate-300">{label}</span>
                <span className="min-w-0 break-words text-indigo-100">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-14 max-w-6xl border-t border-indigo-300/25 pt-5 text-sm text-slate-300">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
    </section>
  )
}

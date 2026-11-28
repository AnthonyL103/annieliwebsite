import type { Accent, LinkRef } from '../data/types'
import { accentStyles } from '../lib/accents'

type Props = { link: LinkRef; accent?: Accent }

export function LinkPill({ link, accent = 'sea' }: Props) {
  const style = accentStyles[accent]
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex rounded-lg border px-3.5 py-2 text-sm font-bold transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${style.chip} ${style.border}`}
    >
      {link.label}
    </a>
  )
}

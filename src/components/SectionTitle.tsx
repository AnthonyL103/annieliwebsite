import type { ReactNode } from 'react'
import type { Accent } from '../data/types'
import { accentStyles } from '../lib/accents'
import { Reveal } from './Reveal'

type Props = {
  /** Short label above the title. */
  eyebrow: string
  title: ReactNode
  subtitle?: string
  accent?: Accent
  align?: 'center' | 'left'
}

export function SectionTitle({ eyebrow, title, subtitle, accent = 'sea', align = 'center' }: Props) {
  const center = align === 'center'
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${accentStyles[accent].text}`}>
        {eyebrow}
      </p>
      <Reveal delay={150}>
        <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={250}>
          <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}

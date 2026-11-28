import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

const colors = {
  gold: 'rgba(147, 160, 255, 0.38)',
  sea: 'rgba(99, 198, 245, 0.37)',
  coral: 'rgba(165, 147, 245, 0.36)',
  palm: 'rgba(97, 213, 204, 0.35)',
} as const

type Props = { children: ReactNode; color?: keyof typeof colors; delay?: number }

/** Highlighter pen swipe across the text, played once when it scrolls into view. */
export function Mark({ children, color = 'gold', delay = 300 }: Props) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5)
  const style = { '--mark': colors[color], '--d': `${delay}ms` } as CSSProperties
  return (
    <span ref={ref} style={style} className={`mark ${inView ? 'in' : ''}`}>
      {children}
    </span>
  )
}

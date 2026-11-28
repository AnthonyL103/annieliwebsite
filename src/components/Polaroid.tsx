type Props = {
  src: string
  alt: string
  caption?: string
  /** Aspect ratio class for the photo window. */
  ratio?: string
  pos?: string
  className?: string
  eager?: boolean
}

/** A framed portfolio photo with an optional caption. */
export function Polaroid({ src, alt, caption, ratio = 'aspect-[4/5]', pos, className = '', eager = false }: Props) {
  return (
    <figure
      className={`portfolio-card relative p-2.5 ${className}`}
    >
      <div className={`${ratio} overflow-hidden rounded-lg bg-slate-100`}>
        <img
          src={src}
          alt={alt}
          style={{ objectPosition: pos }}
          className="h-full w-full object-cover"
          loading={eager ? 'eager' : 'lazy'}
        />
      </div>
      {caption && <figcaption className="px-1 pb-0.5 pt-2 text-center text-sm leading-tight text-ink">{caption}</figcaption>}
    </figure>
  )
}

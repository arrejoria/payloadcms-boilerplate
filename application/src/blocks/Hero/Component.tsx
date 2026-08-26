import type { ReactNode } from 'react'

type Link = { label?: string | null; url?: string | null; newTab?: boolean | null }

type Media = { url?: string | null; alt?: string | null } | number | null

type HeroProps = {
  eyebrow?: string | null
  title?: string | null
  description?: string | null
  primaryCTA?: Link | null
  secondaryCTA?: Link | null
  checklistItems?: { text?: string | null; id?: string | null }[] | null
  heroImage?: Media
}

function CtaLink({ cta, children, className }: { cta?: Link | null; children: ReactNode; className: string }) {
  if (!cta?.label || !cta.url) return null

  return (
    <a className={className} href={cta.url} target={cta.newTab ? '_blank' : undefined} rel={cta.newTab ? 'noreferrer' : undefined}>
      {children}
      <span aria-hidden="true">&#8594;</span>
    </a>
  )
}

export function HeroComponent({ eyebrow, title, description, primaryCTA, secondaryCTA, checklistItems, heroImage }: HeroProps) {
  const image = typeof heroImage === 'object' && heroImage ? heroImage : null

  return (
    <section className="bg-brand-primary px-4 py-16 lg:px-20 lg:py-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
        <div>
          {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand-primary-x-dark">{eyebrow}</p> : null}
          {title ? <h1 className="font-brand text-4xl font-bold leading-[1.08] text-text-primary lg:text-6xl">{title}</h1> : null}
          {description ? <p className="mt-6 max-w-xl text-lg leading-7 text-text-primary">{description}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink cta={primaryCTA} className="inline-flex items-center gap-2 rounded-full bg-brand-primary-x-dark px-5 py-3 font-semibold text-white transition hover:bg-sail-700">
              {primaryCTA?.label}
            </CtaLink>
            <CtaLink cta={secondaryCTA} className="inline-flex items-center gap-2 rounded-full border border-brand-primary-x-dark px-5 py-3 font-semibold text-text-primary transition hover:bg-brand-primary-light">
              {secondaryCTA?.label}
            </CtaLink>
          </div>
          {checklistItems?.length ? (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-text-primary">
              {checklistItems.map((item, index) => item.text ? <li className="flex items-center gap-2" key={item.id ?? index}><span aria-hidden="true">&#10003;</span>{item.text}</li> : null)}
            </ul>
          ) : null}
        </div>
        <div className="min-h-72 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_center,_var(--sail-100),_var(--sand-25)_68%)] p-4 shadow-lg">
          {image?.url ? <img className="h-full min-h-64 w-full rounded-xl object-cover" src={image.url} alt={image.alt ?? ''} /> : <div className="h-full min-h-64 rounded-xl border border-dashed border-sail-400/60" aria-hidden="true" />}
        </div>
      </div>
    </section>
  )
}

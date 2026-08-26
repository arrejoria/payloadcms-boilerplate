import type { Media } from '@/payload-types'

type SocialLinkItem = {
  icon: number | Media | null
  srText: string
  link: string
  id?: string | null
}

type SocialLinksProps = {
  socialLinks: SocialLinkItem[]
  ariaLabel: string
  className?: string
}

export function SocialLinks({ socialLinks, ariaLabel, className }: SocialLinksProps) {
  const items = socialLinks.filter((item) => typeof item.icon === 'object' && item.icon?.url)

  if (!items.length) return null

  return (
    <nav aria-label={ariaLabel} className={`flex items-center gap-5${className ? ` ${className}` : ''}`}>
      {items.map((item) => {
        const icon = typeof item.icon === 'object' ? item.icon : null
        if (!icon?.url) return null
        return (
          <a
            key={item.id}
            href={item.link}
            aria-label={item.srText}
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-8 shrink-0 items-center justify-center transition hover:opacity-80"
          >
            <img className="h-8 w-8" src={icon.url} alt="" aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}

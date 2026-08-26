import { getTranslations } from 'next-intl/server'

import { CtaButton } from '@/components/CtaButton'
import { Link } from '@/i18n/navigation'
import { getHeader } from '@/lib/payload/getHeader'

type HeaderProps = { locale: string }

function anchorHref(anchorId?: string | null) {
  if (!anchorId) return '#'
  return anchorId.startsWith('#') ? anchorId : `#${anchorId}`
}

export async function Header({ locale }: HeaderProps) {
  const t = await getTranslations({ locale, namespace: 'header' })
  const header = await getHeader(locale)
  const logo = typeof header.logo === 'object' && header.logo ? header.logo : null
  const navItems = header.navItems?.filter((item) => item.label && item.anchorId) ?? []
  const ctaHref = anchorHref(header.ctaAnchorId)

  return (
    <header className="relative z-40 bg-wood-50 px-4 py-4 lg:sticky lg:top-0 lg:bg-transparent lg:px-20 lg:py-10">
      <div className="relative mx-auto flex w-full items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3 shadow-header lg:h-[72px] lg:max-w-[1280px] lg:rounded-[20px] lg:px-3 lg:pl-4 lg:py-0">
        <Link className="flex h-10 shrink-0 items-center" href="/" aria-label={t('homeAriaLabel')}>
          {logo?.url ? (
            <img className="max-h-10 max-w-full object-contain" src={logo.url} alt={logo.alt ?? ''} />
          ) : (
            <span className="font-brand text-xl font-bold text-brand-primary-x-dark">Your Site</span>
          )}
        </Link>
        <nav
          aria-label={t('primaryNavigation')}
          className="hidden items-center gap-1 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
        >
          {navItems.map((item, index) => (
            <a
              className={`px-4 py-2 font-sans text-base leading-6 text-text-primary transition hover:text-brand-primary-x-dark ${index === 0 ? 'font-semibold' : 'font-normal'}`}
              href={anchorHref(item.anchorId)}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {header.ctaLabel ? <CtaButton href={ctaHref} label={header.ctaLabel} variant="dark" /> : null}
        </div>
        <details className="group relative lg:hidden">
          <summary
            aria-label={t('openMenu')}
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full bg-brand-primary-x-dark text-white transition group-open:bg-transparent group-open:text-text-primary"
          >
            <span className="sr-only">{t('openMenu')}</span>
            <svg aria-hidden="true" className="h-5 w-5 group-open:hidden" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
            <svg aria-hidden="true" className="hidden h-6 w-6 group-open:block" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          </summary>
          <div className="absolute right-0 top-[calc(100%+0.75rem)] z-10 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white p-3 shadow-header">
            <nav aria-label={t('mobileNavigation')} className="flex flex-col items-center justify-center gap-4 px-3 py-6">
              {navItems.map((item, index) => (
                <a
                  className={`text-base leading-6 text-text-primary transition hover:text-brand-primary-x-dark ${index === 0 ? 'font-semibold' : 'font-normal'}`}
                  href={anchorHref(item.anchorId)}
                  key={item.id}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {header.ctaLabel ? (
              <CtaButton href={ctaHref} label={header.ctaLabel} variant="dark" className="mt-3 w-full justify-center" />
            ) : null}
          </div>
        </details>
      </div>
    </header>
  )
}

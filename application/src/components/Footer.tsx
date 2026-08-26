import { getTranslations } from 'next-intl/server'

import { SocialLinks } from '@/components/SocialLinks'
import { getFooter } from '@/lib/payload/getFooter'

type FooterProps = { locale: string }

export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: 'footer' })
  const footer = await getFooter(locale)
  const logo = typeof footer.logo === 'object' && footer.logo ? footer.logo : null
  const navGroups = footer.navGroups?.filter((group) => group.links?.length) ?? []
  const year = new Date().getFullYear()

  return (
    <footer className="rounded-t-[40px] bg-[#1c1c1c] px-4 lg:px-10">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
        <div className="flex w-full flex-col items-start gap-10 py-10 lg:flex-row lg:flex-wrap lg:gap-[60px] lg:py-20">
          <div className="flex w-full flex-col items-start gap-6 lg:w-[389px]">
            {logo?.url ? (
              <img className="h-10 w-auto" src={logo.url} alt={logo.alt ?? ''} />
            ) : (
              <span className="font-brand text-2xl font-bold text-white">{footer.copyrightOwner || 'Your Site'}</span>
            )}
            {footer.tagline ? <p className="max-w-[279px] font-sans text-lg leading-[1.32] text-white">{footer.tagline}</p> : null}
          </div>
          {navGroups.length ? (
            <nav aria-label={t('navigation')} className="flex w-full flex-col gap-10 sm:flex-row sm:flex-wrap lg:flex-1 lg:justify-end">
              {navGroups.map((group) => (
                <div key={group.id} className="flex w-full flex-col items-start gap-5 sm:w-[220px]">
                  {group.title ? <p className="font-sans text-base font-semibold leading-[1.22] text-gray-700">{group.title}</p> : null}
                  <div className="flex flex-col items-start gap-5">
                    {(group.links ?? []).map((link) =>
                      link.label && link.url ? (
                        <a
                          key={link.id}
                          href={link.url}
                          target={link.newTab ? '_blank' : undefined}
                          rel={link.newTab ? 'noreferrer' : undefined}
                          className="font-sans text-base font-medium leading-none text-gray-500 transition hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : null,
                    )}
                  </div>
                </div>
              ))}
            </nav>
          ) : null}
        </div>
        <div className="h-px w-full bg-white/10" />
        <div className="flex w-full flex-col items-center justify-center gap-6 py-8 sm:flex-row sm:justify-between">
          <p className="font-sans text-sm leading-5 text-gray-500">
            © {year} {footer.copyrightOwner}
            {footer.rightsText ? ` ${footer.rightsText}` : null}
          </p>
          <SocialLinks socialLinks={footer.socialLinks ?? []} ariaLabel={t('socialNavigation')} />
        </div>
      </div>
    </footer>
  )
}

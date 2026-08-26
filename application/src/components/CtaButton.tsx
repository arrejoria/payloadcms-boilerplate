import type { ReactNode } from 'react'

import { Link } from '@/i18n/navigation'

export type CtaButtonVariant = 'primary' | 'dark' | 'brand' | 'light' | 'almond'

interface CtaButtonProps {
  href: string
  label: ReactNode
  variant?: CtaButtonVariant
  newTab?: boolean
  className?: string
  /** Override whether the icon renders. Defaults to the variant's own icon presence. */
  icon?: boolean
}

interface CtaButtonVariantConfig {
  button: string
  icon?: { badge: string; svg: string }
}

const variants: Record<CtaButtonVariant, CtaButtonVariantConfig> = {
  primary: {
    button: 'bg-gray-900 text-white uppercase leading-6 tracking-wider hover:bg-black',
    icon: { badge: 'rounded-[9px] bg-sand-50', svg: 'text-gray-900' },
  },
  dark: {
    button: 'bg-gray-900 text-white leading-none hover:bg-black',
    icon: { badge: 'rounded-md bg-brand-primary', svg: 'text-gray-900' },
  },
  brand: {
    button: 'bg-brand-primary text-gray-900 leading-none hover:bg-brand-primary-dark',
    icon: { badge: 'rounded-md bg-gray-900', svg: 'text-white' },
  },
  light: {
    button: 'bg-[#eff0f1] text-gray-900 leading-none hover:brightness-95',
  },
  almond: {
    button: 'bg-wood-50 text-gray-900 leading-none hover:brightness-95',
  },
}

export function CtaButton({ href, label, variant = 'primary', newTab, className, icon: iconOverride }: CtaButtonProps) {
  const { button, icon } = variants[variant]
  const showIcon = (iconOverride ?? true) && Boolean(icon)

  return (
    <Link
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noreferrer' : undefined}
      className={`inline-flex h-12 items-center gap-3 rounded-xl text-base font-semibold transition ${showIcon ? 'group py-1.5 pl-5 pr-1.5' : 'px-5 py-1.5'} ${button}${className ? ` ${className}` : ''}`}
    >
      {label}
      {showIcon && icon ? (
        <span
          aria-hidden="true"
          className={`flex h-9 w-9 shrink-0 items-center justify-center transition-transform group-hover:scale-110 ${icon.badge}`}
        >
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`shrink-0 ${icon.svg}`}
          >
            <path
              d="M4 12H20M14 18L20 12L14 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      ) : null}
    </Link>
  )
}

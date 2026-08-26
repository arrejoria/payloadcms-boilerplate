import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Inter, Inter_Tight } from 'next/font/google'

import { routing } from '@/i18n/routing'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' })

const DEFAULT_SERVER_URL = 'http://localhost:3000'
const SITE_NAME = 'Payload Boilerplate'

function safeMetadataBase(url: string): URL {
  try {
    return new URL(url)
  } catch {
    return new URL(DEFAULT_SERVER_URL)
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || DEFAULT_SERVER_URL
  const localeUrls = Object.fromEntries(
    routing.locales.map((code) => [code, code === routing.defaultLocale ? baseUrl : `${baseUrl}/${code}`]),
  )
  const canonical = localeUrls[locale] ?? localeUrls[routing.defaultLocale]

  return {
    metadataBase: safeMetadataBase(baseUrl),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: 'A Payload CMS + Next.js starter site.',
    alternates: {
      canonical,
      languages: { ...localeUrls, 'x-default': localeUrls[routing.defaultLocale] },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: locale.replace('-', '_'),
      url: canonical,
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages()

  return (
    <html lang={locale}>
      <body className={`${inter.variable} ${interTight.variable} font-sans`}>
        <NextIntlClientProvider locale={locale} messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}

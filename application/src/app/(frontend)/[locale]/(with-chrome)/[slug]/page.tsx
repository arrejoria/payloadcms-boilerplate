import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPageBySlug } from '@/lib/payload/getPageBySlug'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const page = await getPageBySlug(slug, locale)
  const noIndex = Boolean(page?.meta?.noIndex)

  return { robots: { index: !noIndex, follow: !noIndex } }
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const page = await getPageBySlug(slug, locale)

  if (!page) notFound()

  return <RenderBlocks blocks={page.layout as never} />
}

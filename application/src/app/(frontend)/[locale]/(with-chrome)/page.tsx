import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPageBySlug } from '@/lib/payload/getPageBySlug'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const page = await getPageBySlug('home', locale)
  const noIndex = Boolean(page?.meta?.noIndex)

  return { robots: { index: !noIndex, follow: !noIndex } }
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const page = await getPageBySlug('home', locale)

  if (!page) notFound()

  return <RenderBlocks blocks={page.layout as never} />
}

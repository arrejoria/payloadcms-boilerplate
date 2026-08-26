import type { MetadataRoute } from 'next'

import config from '@payload-config'
import { getPayload } from 'payload'

const DEFAULT_SERVER_URL = 'http://localhost:3000'

// Without this, Next treats a param-less sitemap route as static and renders it once at
// `next build` — which needs a reachable Postgres and PAYLOAD_SECRET at image-build time,
// before most deploy pipelines have either, and would freeze the sitemap's content as of
// whatever pages existed at build time instead of reflecting the live CMS.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || DEFAULT_SERVER_URL
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'pages',
    where: { _status: { equals: 'published' } },
    depth: 0,
    pagination: false,
    overrideAccess: false,
  })

  const entries: MetadataRoute.Sitemap = []

  for (const page of docs) {
    if (page.meta?.noIndex) continue

    const path = page.slug === 'home' ? '' : `/${page.slug}`

    entries.push({
      url: `${baseUrl}${path}`,
      lastModified: page.updatedAt ? new Date(page.updatedAt) : undefined,
    })
  }

  return entries
}

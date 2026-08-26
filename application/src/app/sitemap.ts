import type { MetadataRoute } from 'next'

import config from '@payload-config'
import { getPayload } from 'payload'

const DEFAULT_SERVER_URL = 'http://localhost:3000'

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

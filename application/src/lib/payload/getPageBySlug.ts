import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getPageBySlug = cache(async function getPageBySlug(slug: string, locale: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'pages',
    where: {
      and: [
        { slug: { equals: slug } },
        { _status: { equals: 'published' } },
      ],
    },
    depth: 2,
    limit: 1,
    pagination: false,
    overrideAccess: false,
    locale: locale as 'en',
  })

  return result.docs[0] ?? null
})

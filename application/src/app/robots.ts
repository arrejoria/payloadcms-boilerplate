import type { MetadataRoute } from 'next'

const DEFAULT_SERVER_URL = 'http://localhost:3000'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || DEFAULT_SERVER_URL

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

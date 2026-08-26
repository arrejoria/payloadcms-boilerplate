import config from '@payload-config'
import { getPayload } from 'payload'

export async function getHeader(locale: string) {
  const payload = await getPayload({ config })
  return payload.findGlobal({
    slug: 'header',
    locale: locale as 'en',
    overrideAccess: false,
  })
}

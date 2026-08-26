import config from '@payload-config'
import { getPayload } from 'payload'

export async function getFooter(locale: string) {
  const payload = await getPayload({ config })
  return payload.findGlobal({
    slug: 'footer',
    locale: locale as 'en',
    overrideAccess: false,
  })
}

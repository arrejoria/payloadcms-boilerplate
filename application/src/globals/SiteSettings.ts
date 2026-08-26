import type { GlobalConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: anyone, update: authenticated },
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: 'Payload Boilerplate' },
    { name: 'siteDescription', type: 'textarea', localized: true },
    { name: 'favicon', type: 'upload', relationTo: 'media' },
    { name: 'defaultOpenGraphImage', type: 'upload', relationTo: 'media' },
    { name: 'gtmId', type: 'text' },
  ],
}

import type { CollectionConfig } from 'payload'
import path from 'path'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [{ name: 'alt', type: 'text', localized: true }],
  upload: { staticDir: path.resolve(process.cwd(), 'media') },
}

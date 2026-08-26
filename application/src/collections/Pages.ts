import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { Hero } from '@/blocks/Hero/config'
import { slug } from '@/fields/slug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', '_status', 'updatedAt'] },
  versions: { drafts: { autosave: true }, maxPerDoc: 20 },
  access: {
    read: authenticatedOrPublished,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    ...slug,
    {
      name: 'layout',
      type: 'blocks',
      required: true,
      localized: true,
      blocks: [Hero],
      admin: { initCollapsed: true },
    },
  ],
}

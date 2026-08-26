import type { GlobalConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: anyone, update: authenticated },
  fields: [
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'navItems',
      type: 'array',
      minRows: 4,
      maxRows: 4,
      admin: {
        description: 'Use stable anchor IDs for landing sections, for example product or contact.',
      },
      fields: [
        { name: 'label', type: 'text', required: true, localized: true },
        { name: 'anchorId', type: 'text', required: true },
      ],
    },
    { name: 'ctaLabel', type: 'text', localized: true, required: true },
    {
      name: 'ctaAnchorId',
      type: 'text',
      required: true,
      admin: {
        description: 'Stable anchor ID for the primary CTA target, for example contact.',
      },
    },
  ],
}

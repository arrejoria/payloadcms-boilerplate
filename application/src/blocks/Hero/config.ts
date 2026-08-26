import type { Block } from 'payload'

import { linkFields } from '@/fields/link'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  fields: [
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'description', type: 'textarea', localized: true },
    {
      name: 'primaryCTA',
      type: 'group',
      fields: linkFields,
    },
    {
      name: 'secondaryCTA',
      type: 'group',
      fields: linkFields,
    },
    {
      name: 'checklistItems',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true, localized: true }],
    },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
  ],
}

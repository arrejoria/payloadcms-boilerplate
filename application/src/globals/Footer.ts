import type { GlobalConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { linkFields } from '@/fields/link'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: anyone, update: authenticated },
  fields: [
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'tagline', type: 'text', localized: true },
    { name: 'contactEmail', type: 'email' },
    { name: 'copyrightOwner', type: 'text', defaultValue: 'Your Company' },
    { name: 'rightsText', type: 'text', localized: true },
    {
      name: 'navGroups',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'links', type: 'array', fields: linkFields },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      admin: {
        description: 'Social media icons shown in the footer, in display order.',
      },
      fields: [
        { name: 'icon', type: 'upload', relationTo: 'media', required: true },
        { name: 'srText', type: 'text', localized: true, required: true },
        { name: 'link', type: 'text', required: true },
      ],
    },
  ],
}

import type { SanitizedConfig } from 'payload'

import { getPayload } from 'payload'

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@example.com'
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'change-me-now'

export const script = async (config: SanitizedConfig) => {
  const payload = await getPayload({ config })

  const existingAdmins = await payload.find({ collection: 'users', limit: 1 })
  if (existingAdmins.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
    })
    payload.logger.info(`Seeded admin user ${ADMIN_EMAIL} (password: ${ADMIN_PASSWORD}) — change it after first login.`)
  }

  await payload.updateGlobal({
    slug: 'header',
    data: {
      navItems: [
        { label: 'Product', anchorId: 'product' },
        { label: 'Features', anchorId: 'features' },
        { label: 'Pricing', anchorId: 'pricing' },
        { label: 'Contact', anchorId: 'contact' },
      ],
      ctaLabel: 'Get started',
      ctaAnchorId: 'contact',
    },
  })
  payload.logger.info('Seeded header content.')

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      tagline: 'Built with Payload CMS and Next.js.',
      copyrightOwner: 'Your Company',
      rightsText: 'All rights reserved.',
    },
  })
  payload.logger.info('Seeded footer content.')

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Payload Boilerplate',
      siteDescription: 'A Payload CMS + Next.js starter site.',
    },
  })
  payload.logger.info('Seeded site settings.')

  const existingHome = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
  })

  const homeLayout = [
    {
      blockType: 'hero' as const,
      eyebrow: 'Welcome',
      title: 'Your site starts here',
      description: 'Edit this page from the Payload admin panel to make it your own.',
      primaryCTA: { label: 'Get started', url: '#', newTab: false },
      secondaryCTA: { label: 'Learn more', url: '#', newTab: false },
      checklistItems: [{ text: 'Payload CMS' }, { text: 'Next.js' }, { text: 'Tailwind CSS' }],
    },
  ]

  if (existingHome.docs[0]) {
    await payload.update({
      collection: 'pages',
      id: existingHome.docs[0].id,
      data: { title: 'Home', layout: homeLayout },
    })
  } else {
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Home',
        slug: 'home',
        _status: 'published',
        layout: homeLayout,
      },
    })
  }

  payload.logger.info('Seeded home page.')
  process.exit(0)
}

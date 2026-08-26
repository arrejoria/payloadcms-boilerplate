import { postgresAdapter } from '@payloadcms/db-postgres'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import type { Config, Field, Plugin } from 'payload'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Hero } from '@/blocks/Hero/config'
import { Media } from '@/collections/Media'
import { Pages } from '@/collections/Pages'
import { Users } from '@/collections/Users'
import { Footer } from '@/globals/Footer'
import { Header } from '@/globals/Header'
import { SiteSettings } from '@/globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// @payloadcms/plugin-seo always appends its `meta` group to the main column (or its own
// tab). Moving it to the sidebar isn't a plugin option, so we relocate it after the plugin runs.
function withSeoSidebar(plugin: Plugin): Plugin {
  return async (config: Config) => {
    const result = await plugin(config)

    return {
      ...result,
      collections: result.collections?.map((collection) => {
        if (collection.slug !== 'pages') return collection

        return {
          ...collection,
          fields: collection.fields.map((field): Field => {
            if (!('name' in field) || field.name !== 'meta') return field
            return { ...field, admin: { ...field.admin, position: 'sidebar' } } as Field
          }),
        }
      }),
    }
  }
}

export default buildConfig({
  bin: [
    {
      key: 'seed',
      scriptPath: path.resolve(dirname, 'seed.ts'),
    },
  ],
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Users, Media, Pages],
  blocks: [Hero],
  globals: [Header, Footer, SiteSettings],
  localization: {
    locales: ['en'],
    defaultLocale: 'en',
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Dev-mode schema push (the default when `push` is omitted) re-runs on every request under
  // Turbopack + devBundleServerPackages:false — @payloadcms/drizzle's re-run guard lives in
  // module scope, which gets reset on each request instead of persisting for the process.
  // Formal migrations sidestep that entirely: `pnpm payload migrate` applies committed,
  // reviewable migration files instead of diffing the live DB on every request.
  db: postgresAdapter({ push: false, pool: { connectionString: process.env.DATABASE_URL || '' } }),
  sharp,
  plugins: [
    withSeoSidebar(
      seoPlugin({
        collections: ['pages'],
        uploadsCollection: 'media',
        fields: ({ defaultFields }) => [
          ...defaultFields,
          {
            name: 'noIndex',
            type: 'checkbox',
            label: 'No index',
            defaultValue: false,
            admin: {
              description: 'Excludes this page from the sitemap and adds the noindex tag.',
            },
          },
        ],
      }),
    ),
  ],
})

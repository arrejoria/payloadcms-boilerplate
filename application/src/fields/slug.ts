import type { Field } from 'payload'

// 'home' is deliberately NOT reserved here: it's the internal sentinel the frontend uses
// to identify the site root (see app/sitemap.ts and the (with-chrome)/page.tsx route), not
// a URL path segment, and the seed script depends on being able to create that document.
const RESERVED_SLUGS = ['admin', 'api']

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const slug: Field[] = [
  {
    name: 'slug',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    validate: (value: string | null | undefined) => {
      if (typeof value === 'string' && RESERVED_SLUGS.includes(value)) {
        return `"${value}" is a reserved slug and cannot be used.`
      }
      return true
    },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          if (value) return value

          const title = typeof data?.title === 'string' ? data.title : undefined
          return title ? slugify(title) : value
        },
      ],
    },
  },
]

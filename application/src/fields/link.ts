import type { Field } from 'payload'

export const linkFields: Field[] = [
  { name: 'label', type: 'text', required: true, localized: true },
  { name: 'url', type: 'text', required: true },
  { name: 'newTab', type: 'checkbox', defaultValue: false },
]

export const link: Field[] = [{ name: 'link', type: 'group', fields: linkFields }]

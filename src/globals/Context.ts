import { GlobalConfig } from 'payload'

export const ContextSection: GlobalConfig = {
  slug: 'context-section',
  label: 'Context Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'solvedProblem',
      type: 'richText',
      required: true,
    },
  ],
}

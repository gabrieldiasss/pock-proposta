import { GlobalConfig } from 'payload'

export const PremisesSection: GlobalConfig = {
  slug: 'premises-section',
  label: 'Premises Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'premises',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'step',
          type: 'number',
          required: true,
        },
        {
          name: 'premise',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}

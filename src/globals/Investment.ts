import { GlobalConfig } from 'payload'

export const InvestmentSection: GlobalConfig = {
  slug: 'investment-section',
  label: 'Investment Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'investments',
      type: 'array',
      fields: [
        {
          name: 'source',
          type: 'text',
          required: true,
        },
        {
          name: 'financialValue',
          type: 'number',
        },
        {
          name: 'economicValue',
          type: 'number',
        },
      ],
    },
  ],
}

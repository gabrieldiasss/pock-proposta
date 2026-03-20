import { GlobalConfig } from 'payload'

export const RisksSection: GlobalConfig = {
  slug: 'risks-section',
  label: 'Risks Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'risks',
      type: 'array',
      fields: [
        {
          name: 'risk',
          type: 'text',
          required: true,
        },
        {
          name: 'consequence',
          type: 'text',
          required: true,
        },
        {
          name: 'level',
          type: 'select',
          options: [
            { label: 'Low', value: 'low' },
            { label: 'Medium', value: 'medium' },
            { label: 'High', value: 'high' },
          ],
          required: true,
        },
        {
          name: 'responsible',
          type: 'select',
          required: true,
          options: [
            { label: 'Henkel', value: 'henkel' },
            { label: 'Senai', value: 'senai' },
          ],
        },
      ],
    },
  ],
}

import { GlobalConfig } from 'payload'

export const MacroDeliveriesSection: GlobalConfig = {
  slug: 'macro-deliveries-section',
  label: 'Macro Deliveries Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'steps',
      type: 'array',
      fields: [
        {
          name: 'step',
          type: 'number',
          required: true,
        },
        {
          name: 'macroDelivery',
          type: 'text',
          required: true,
        },
        {
          name: 'detail',
          type: 'text',
          required: true,
        },
        {
          name: 'area',
          type: 'array',
          required: true,
          fields: [
            {
              name: 'areaName',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}

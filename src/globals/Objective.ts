import { GlobalConfig } from 'payload'

export const ObjectiveSection: GlobalConfig = {
  slug: 'objective-section',
  label: 'Objective Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'objectiveText',
      type: 'richText',
      required: true,
    },
  ],
}

import { GlobalConfig } from 'payload'

export const ScopeSection: GlobalConfig = {
  slug: 'scope-section',
  label: 'Scope Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'scopes',
      type: 'array',
      fields: [
        {
          name: 'scope',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'no_scopes',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'no_scope',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}

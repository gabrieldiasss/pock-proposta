import { getGlobals } from '@/hooks/useGlobals'
import { GlobalConfig, NumberField } from 'payload'

export const ScheduleSection: GlobalConfig = {
  slug: 'schedule-section',
  label: 'Schedule Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'activities',
      type: 'array',
      fields: [
        {
          name: 'activity',
          type: 'text',
          required: true,
        },
        {
          name: 'months',
          type: 'group',
          fields: [
            {
              name: 'start',
              type: 'number' as const,
              required: true,
              validate: async (
                value: number | null | undefined,
                ctx: Parameters<NonNullable<NumberField['validate']>>[1],
              ) => {
                if (value === undefined || value === null) return true

                if (value < 1) {
                  return 'Data de início não pode ser menor que 1'
                }

                const { data } = await getGlobals({ slug: 'hero-section' })

                if (value > data.duration) {
                  return 'Data de início não pode ser maior que a duração total do projeto'
                }

                if (value > ctx.siblingData.end) {
                  return 'Data de início não pode ser maior que a data de término da atividade'
                }

                return true
              },
            },
            {
              name: 'end',
              type: 'number',
              required: true,

              validate: async (
                value: number | null | undefined,
                ctx: Parameters<NonNullable<NumberField['validate']>>[1],
              ) => {
                const { data } = await getGlobals({ slug: 'hero-section' })

                if (!value) return true

                if (value < ctx.siblingData.start) {
                  return 'Data de término não pode ser menor que a data de início'
                }

                if (value > data.duration) {
                  return 'Data de término da atividade não pode ser maior que a duração total do projeto'
                }

                return true
              },
            },
          ],
        },
      ],
    },
  ],
}

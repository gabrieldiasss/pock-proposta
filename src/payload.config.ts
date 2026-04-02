import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { HeroSection } from './globals/HeroSection'
import { ContextSection } from './globals/Context'
import { ObjectiveSection } from './globals/Objective'
import { PremisesSection } from './globals/Premisses'
import { ScheduleSection } from './globals/Schedule'
import { ScopeSection } from './globals/Scope'
import { RisksSection } from './globals/Risks'
import { MacroDeliveriesSection } from './globals/MacroDeliveries'
import { InvestmentSection } from './globals/Investment'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '- Distrito Tecnológico',
    },
  },
  collections: [Users],
  globals: [
    HeroSection,
    ContextSection,
    ObjectiveSection,
    PremisesSection,
    ScopeSection,
    RisksSection,
    MacroDeliveriesSection,
    ScheduleSection,
    InvestmentSection,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [],
})

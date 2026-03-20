import { getPayload, GlobalSlug } from 'payload'
import config from '@/payload.config'

export async function getGlobals({ slug }: { slug: GlobalSlug }) {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const data = await payload.findGlobal({
    slug,
  })

  return {
    data,
  }
}

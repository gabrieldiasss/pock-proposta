import { getGlobals } from '@/hooks/useGlobals'
import './style.css'
import { RichText } from '@payloadcms/richtext-lexical/react'

export async function Objetivo() {
  const { data } = await getGlobals({ slug: 'objective-section' })

  return (
    <section id="objetivo">
      <div className="container">
        <div className="section-label">02 — Objetivo</div>
        <div className="objetivo-inner">
          <div className="objetivo-number">02</div>
          <div>
            <div className="objetivo-text">
              <RichText data={data?.objectiveText} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

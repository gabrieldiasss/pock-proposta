import { getGlobals } from '@/hooks/useGlobals'
import { RichText } from '@payloadcms/richtext-lexical/react'
import './style.css'

export async function Contexto() {
  const { data } = await getGlobals({ slug: 'context-section' })

  return (
    <section id="contexto">
      <div className="container">
        <div className="section-label">01 — Contexto</div>
        <div className="context-grid">
          <div>
            <h2 className="section-title">O problema que precisamos resolver</h2>
            <div className="context-text">
              <RichText data={data?.solvedProblem} />
              <div className="context-highlight">
                <div className="context-highlight-value">18 kg</div>
                <div className="context-highlight-label">
                  de adesivo desperdiçado por turno de 8h
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="context-diagram">
              <div className="diagram-title">Fluxo do processo monitorado</div>
              <div className="diagram-node">
                <div className="diagram-node-icon">📦</div>
                <div className="diagram-node-label">Contagem de Entrada</div>
                <div className="diagram-node-sub">Sensor fotoelétrico</div>
              </div>
              <div className="diagram-node" style={{ marginTop: '2px' }}>
                <div className="diagram-node-icon">🌡️</div>
                <div className="diagram-node-label">Temperatura do Adesivo</div>
                <div className="diagram-node-sub">Sensor laser</div>
              </div>
              <div className="diagram-node" style={{ marginTop: '2px' }}>
                <div className="diagram-node-icon">💧</div>
                <div className="diagram-node-label">Flow Meter — Coleiro Nordson</div>
                <div className="diagram-node-sub">Fluxo de cola</div>
              </div>
              <div className="diagram-node" style={{ marginTop: '2px' }}>
                <div className="diagram-node-icon">👁️</div>
                <div className="diagram-node-label">Sensor de Aba Aberta</div>
                <div className="diagram-node-sub">Inspeção visual</div>
              </div>
              <div
                className="diagram-node"
                style={{ marginTop: '2px', borderLeft: '2px solid #22C55E' }}
              >
                <div
                  className="diagram-node-icon"
                  style={{ background: 'rgba(34,197,94,.1)', borderColor: 'rgba(34,197,94,.3)' }}
                >
                  ✓
                </div>
                <div className="diagram-node-label" style={{ color: '#22C55E' }}>
                  Contagem de Saída
                </div>
                <div className="diagram-node-sub">Embalagens OK</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

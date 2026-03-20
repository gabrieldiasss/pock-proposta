import { getGlobals } from '@/hooks/useGlobals'
import './style.css'

export async function Macroentregas() {
  const { data } = await getGlobals({ slug: 'macro-deliveries-section' })

  return (
    <section id="macroentregas">
      <div className="container">
        <div className="section-label">05 — Macroentregas</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          Fases do projeto
        </h2>
        <table className="macro-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>Nº</th>
              <th style={{ width: '220px' }}>Macroentrega</th>
              <th>Detalhamento</th>
              <th style={{ width: '160px' }}>Área</th>
            </tr>
          </thead>
          <tbody>
            {data.steps.map((step, index) => (
              <tr key={index}>
                <td>
                  <div className="macro-num">{step.step.toString().padStart(2, '0')}</div>
                </td>
                <td>
                  <div className="macro-name">{step.macroDelivery}</div>
                </td>
                <td>{step.detail}</td>
                <td>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '.06em',
                      textTransform: 'uppercase',
                      color: 'var(--muted)',
                    }}
                  >
                    {step.area.map((area, index) => {
                      const areaName =
                        index < step.area.length - 1 ? area.areaName + ' + ' : area.areaName

                      return <>{areaName}</>
                    })}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="trl-row">
          <span className="trl-label">TRL</span>
          <div className="trl-badges">
            <div className="trl-badge from">TRL 4</div>
            <div className="trl-arrow">→</div>
            <div className="trl-badge to">TRL 6</div>
          </div>
          <div
            style={{
              flex: 1,
              padding: '0 24px',
              fontSize: '12px',
              color: 'var(--muted)',
              fontWeight: 300,
            }}
          >
            De conceitos validados de forma isolada até demonstração de protótipo integrado em
            ambiente industrial relevante.
          </div>
        </div>
      </div>
    </section>
  )
}

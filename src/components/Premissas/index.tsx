import { getGlobals } from '@/hooks/useGlobals'
import './style.css'

export async function Premissas() {
  const { data } = await getGlobals({ slug: 'premises-section' })

  return (
    <section id="premissas">
      <div className="container">
        <div className="section-label">03 — Premissas</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          Condições para execução do projeto
        </h2>
        <div className="premissas-grid">
          {data?.premises.map((item) => (
            <div className="premissa-card" key={item.step}>
              <div className="premissa-number">P{String(item.step).padStart(2, '0')}</div>
              <div className="premissa-text">{item.premise}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

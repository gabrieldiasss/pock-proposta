import { getGlobals } from '@/hooks/useGlobals'
import './style.css'

export async function Escopo() {
  const { data } = await getGlobals({ slug: 'scope-section' })

  return (
    <section id="escopo">
      <div className="container">
        <div className="section-label">04 — Escopo</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          O que está dentro e fora do projeto
        </h2>
        <div className="escopo-grid">
          <div className="escopo-col">
            <div className="escopo-col-title">
              <span className="dot green"></span>Escopo
            </div>
            <ul className="escopo-list">
              {data?.scopes?.map((item, index) => (
                <li key={index} className="escopo-item">
                  {item.scope}
                </li>
              ))}
            </ul>
          </div>
          <div className="escopo-col" style={{ background: 'rgba(232,23,58,.04)' }}>
            <div className="escopo-col-title">
              <span className="dot red"></span>Não Escopo
            </div>
            <ul className="escopo-list">
              {data?.no_scopes?.map((item, index) => (
                <li key={index} className="escopo-item">
                  {item.no_scope}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

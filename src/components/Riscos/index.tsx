import { getGlobals } from '@/hooks/useGlobals'
import './style.css'

export async function Riscos() {
  const { data } = await getGlobals({ slug: 'risks-section' })

  const level: { [key: string]: string } = {
    medium: 'Médio',
    high: 'Alto',
    low: 'Baixo',
  }

  return (
    <section id="riscos">
      <div className="container">
        <div className="section-label">07 — Matriz de Riscos</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          Riscos identificados e estratégias
        </h2>
        <div className="riscos-grid">
          <div className="risco-header-row">
            <div className="risco-header-cell">Risco</div>
            <div className="risco-header-cell">Consequência</div>
            <div className="risco-header-cell">Exposição</div>
            <div className="risco-header-cell">Responsável</div>
          </div>
          {data.risks.map((risk) => (
            <div className="risco-card">
              <div className="risco-cell">{risk.risk}</div>

              <div className="risco-cell">{risk.consequence}</div>
              <div className="risco-cell">
                <span className={`badge badge-${risk.level}`}>{level[risk.level]}</span>
              </div>
              <div className="risco-cell">{risk.responsible}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

{
  /* <div className="risco-card">
            <div className="risco-cell">
              <div className="risco-cell-title">Identificação</div>Falha na medição de temperatura
              do adesivo
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Consequência</div>Aplicação incorreta do adesivo e
              falha no fechamento de embalagens
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Nível</div>
              <span className="badge badge-medio">Médio</span>
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Resp.</div>SENAI
            </div>
          </div>
          <div className="risco-card">
            <div className="risco-cell">
              <div className="risco-cell-title">Identificação</div>Atraso na liberação de acessos e
              ambientes em nuvem
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Consequência</div>Bloqueio do desenvolvimento,
              testes e integração do software
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Nível</div>
              <span className="badge badge-alto">Alto</span>
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Resp.</div>HENKEL
            </div>
          </div>
          <div className="risco-card">
            <div className="risco-cell">
              <div className="risco-cell-title">Identificação</div>Falha na comunicação entre
              automação e software
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Consequência</div>Indisponibilidade de relatórios,
              alarmes e dados históricos
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Nível</div>
              <span className="badge badge-baixo">Baixo</span>
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Resp.</div>SENAI
            </div>
          </div>
          <div className="risco-card">
            <div className="risco-cell">
              <div className="risco-cell-title">Identificação</div>Atraso ou não aquisição de
              sensores e componentes
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Consequência</div>Atraso no cronograma e impacto nas
              macroentregas
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Nível</div>
              <span className="badge badge-medio">Médio</span>
            </div>
            <div className="risco-cell">
              <div className="risco-cell-title">Resp.</div>SENAI / HENKEL
            </div>
          </div> */
}

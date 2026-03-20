import { getGlobals } from '@/hooks/useGlobals'
import './style.css'

export async function Hero() {
  const { data } = await getGlobals({ slug: 'hero-section' })

  function formatCurrencyBRL(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  return (
    <section id="hero" style={{ padding: 0, border: 'none' }}>
      <div className="hero">
        <div className="hero-left">
          <div className="hero-tag fade-up d1">Pré Proposta · 2026</div>
          <h1 className="hero-client fade-up d2">
            {data?.companyName}
            {data.companyComplemention && <span>{data.companyComplemention}</span>}
          </h1>
          <p className="hero-title fade-up d3">{data.propostal}</p>
          <div className="hero-meta fade-up d4">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Duração</span>
              <span className="hero-meta-value">{data.duration} meses</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">TRL Final</span>
              <span className="hero-meta-value">{data.trlEnd}</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Investimento</span>
              <span className="hero-meta-value">{formatCurrencyBRL(data.price)}</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-grid-pattern"></div>
          <div className="hero-accent"></div>
          <div className="hero-bg-text">EOL</div>
          <div className="hero-number">01</div>
        </div>
      </div>
    </section>
  )
}

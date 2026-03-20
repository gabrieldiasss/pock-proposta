import './style.css'
import { getGlobals } from '@/hooks/useGlobals'
import { DonutChart } from './DonutOrcamento'

export async function Orcamento() {
  const { data } = await getGlobals({ slug: 'investment-section' })

  const total = data.investments.reduce((sum, inv) => {
    const value = inv.financialValue ?? inv.economicValue ?? 0
    return sum + value
  }, 0)

  return (
    <section id="orcamento">
      <div className="container">
        <div className="section-label">08 — Orçamento</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          Investimento por fonte
        </h2>
        <div className="orcamento-layout">
          <table className="orcamento-table">
            <thead>
              <tr>
                <th>Fonte</th>
                <th>Contrapartida Financeira</th>
                <th>Contrapartida Econômica</th>
              </tr>
            </thead>
            <tbody>
              {data.investments.map((investiment) => (
                <tr key={investiment.source}>
                  <td className="fonte">{investiment.source}</td>
                  <td className="valor">
                    {investiment.financialValue?.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    }) ?? '-'}
                  </td>
                  <td style={{ color: 'var(--muted)' }}>
                    {investiment.economicValue?.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    }) ?? '-'}
                  </td>
                </tr>
              ))}
              <tr className="total-row">
                <td className="fonte" style={{ fontSize: '16px', color: 'var(--pure)' }}>
                  Total
                </td>
                <td className="valor" style={{ fontSize: '20px', color: 'var(--red)' }} colSpan={3}>
                  {total.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </td>
              </tr>
            </tbody>
          </table>
          <DonutChart investments={data.investments} total={total} />
        </div>
      </div>
    </section>
  )
}

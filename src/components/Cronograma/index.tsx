import { getGlobals } from '@/hooks/useGlobals'
import './style.css'

export async function Cronograma() {
  const { data } = await getGlobals({ slug: 'schedule-section' })
  const { data: heroData } = await getGlobals({ slug: 'hero-section' })

  return (
    <section id="cronograma">
      <div className="container">
        <div className="section-label">06 — Cronograma</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          {heroData.duration} meses de execução
        </h2>
        <div className="gantt">
          <table className="gantt-table">
            <thead className="gantt-header">
              <tr>
                <th>Atividade</th>
                {Array.from({ length: heroData.duration }).map((_, i) => (
                  <th key={i}>M{i + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.activities.map((item, idx) => (
                <tr key={idx} className="gantt-row">
                  <td>{item.activity}</td>
                  {Array.from({ length: heroData.duration }).map((_, mIndex) => {
                    const m = mIndex + 1
                    const isActive = m >= item.months.start && m <= item.months.end
                    const isStart = m === item.months.start
                    const isEnd = m === item.months.end
                    const isMilestone = !item.months && item.months.end === m

                    return (
                      <td key={mIndex}>
                        <div className="gantt-cell">
                          {isActive && (
                            <div
                              className={`gantt-bar ${item.mob ? 'mob' : ''}`}
                              style={{
                                left: isStart ? '10%' : '0',
                                right: isEnd ? '10%' : '0',
                                borderLeft: isStart ? undefined : 'none',
                              }}
                            />
                          )}
                          {isMilestone && <div className="gantt-milestone" />}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

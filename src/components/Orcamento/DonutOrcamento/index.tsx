'use client'
import { useState } from 'react'
import { useDonutChart } from '@/hooks/useDonutChart'
import './style.css'

export function DonutChart({ investments, total }) {
  const [hoveredSource, setHoveredSource] = useState<string | null>(null)
  const { slices, radius } = useDonutChart(investments)

  const getPercentageSources = investments.map((item) => {
    return {
      source: item.source,
      percentage: ((item.financialValue ?? item.economicValue ?? 0) / total) * 100,
    }
  })

  return (
    <div className="orcamento-card">
      <div className="orcamento-card-label">Investimento total</div>
      <div className="orcamento-card-value">
        {total.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        })}
      </div>
      <div className="donut-wrap">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="#1a1a1a" strokeWidth="16" />
          {slices.map((slice) => (
            <circle
              key={slice.source}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth="16"
              strokeDasharray={`${slice.dash} ${slice.gap}`}
              strokeDashoffset={slice.offset}
              style={{
                cursor: 'pointer',
                transition: 'opacity 0.2s',
                opacity: hoveredSource && hoveredSource !== slice.source ? 0.3 : 1,
              }}
              onMouseEnter={() => setHoveredSource(slice.source)}
              onMouseLeave={() => setHoveredSource(null)}
            />
          ))}
        </svg>
        <div className="donut-center">{hoveredSource ?? '100%'}</div>
      </div>
      <div className="legend">
        {getPercentageSources.map((item, index) => (
          <div className="legend-item" key={item.source}>
            <div className="legend-dot" style={{ background: slices[index].color }}></div>
            <span className="legend-name">{item.source}</span>
            <span className="legend-pct">{item.percentage.toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

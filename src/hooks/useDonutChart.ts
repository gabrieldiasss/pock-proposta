// useDonutChart.ts

const RADIUS = 38
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Gerador de cores limitado ao espectro de vermelho
function generateRedShades(count: number): string[] {
  const baseShades = [
    '#E8173A', // vermelho vivo
    '#8B0F22', // vermelho escuro
    '#C41230', // vermelho médio
    '#FF2D55', // vermelho rosado
    '#6B0A1A', // vinho escuro
    '#A50E28', // vermelho profundo
    '#FF1A3C', // vermelho brilhante
    '#5C0815', // bordô
  ]

  if (count <= baseShades.length) {
    return baseShades.slice(0, count)
  }

  // Gera mais tons se necessário
  const extra: string[] = []
  for (let i = baseShades.length; i < count; i++) {
    const lightness = Math.max(20, 60 - i * 5)
    const saturation = Math.min(100, 80 + (i % 3) * 7)
    extra.push(`hsl(348, ${saturation}%, ${lightness}%)`)
  }

  return [...baseShades, ...extra]
}

interface Investment {
  source: string
  financialValue?: number
  economicValue?: number
}

interface Slice {
  source: string
  percentage: number
  dash: number
  gap: number
  offset: number
  color: string
}

interface UseDonutChartReturn {
  slices: Slice[]
  circumference: number
  radius: number
}

export function useDonutChart(investments: Investment[]): UseDonutChartReturn {
  const total = investments.reduce(
    (acc, item) => acc + (item.financialValue ?? item.economicValue ?? 0),
    0,
  )

  if (total === 0) return { slices: [], circumference: CIRCUMFERENCE, radius: RADIUS }

  const colors = generateRedShades(investments.length)

  const percentages = investments.map((item) => ({
    source: item.source,
    percentage: ((item.financialValue ?? item.economicValue ?? 0) / total) * 100,
  }))

  const slices = percentages.map((item, index) => {
    const dash = (item.percentage / 100) * CIRCUMFERENCE
    const offset = percentages
      .slice(0, index)
      .reduce((acc, prev) => acc + (prev.percentage / 100) * CIRCUMFERENCE, 0)

    return {
      source: item.source,
      percentage: item.percentage,
      dash,
      gap: CIRCUMFERENCE - dash,
      offset: -offset,
      color: colors[index],
    }
  })

  return { slices, circumference: CIRCUMFERENCE, radius: RADIUS }
}

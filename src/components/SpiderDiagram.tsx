'use client'
import { motion } from 'framer-motion'
import type { CategoryResult } from '@/types/assessment'

interface Props {
  results: CategoryResult[]
  size?: number
}

export default function SpiderDiagram({ results, size = 400 }: Props) {
  const centre = size / 2
  const maxRadius = size * 0.38
  const numAxes = results.length

  const sortedScores = [...results].map(r => r.score).sort((a, b) => a - b)
  const gapLabelThreshold = sortedScores[2] // third lowest = gap threshold

  function getPoint(index: number, score: number) {
    const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2
    const r = maxRadius * (score / 100)
    return {
      x: centre + r * Math.cos(angle),
      y: centre + r * Math.sin(angle),
    }
  }

  function getAxisEnd(index: number) {
    const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2
    return {
      x: centre + maxRadius * Math.cos(angle),
      y: centre + maxRadius * Math.sin(angle),
    }
  }

  function getLabelPos(index: number) {
    const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2
    const r = maxRadius + 28
    return {
      x: centre + r * Math.cos(angle),
      y: centre + r * Math.sin(angle),
    }
  }

  // Build polygon path from scores
  const polygonPoints = results
    .map((r, i) => {
      const p = getPoint(i, r.score)
      return `${p.x},${p.y}`
    })
    .join(' ')

  // Reference rings at 25%, 50%, 75%
  const rings = [25, 50, 75]

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-sm md:max-w-md"
      >
        {/* Reference rings */}
        {rings.map(pct => {
          const ringPoints = results
            .map((_, i) => {
              const p = getPoint(i, pct)
              return `${p.x},${p.y}`
            })
            .join(' ')
          return (
            <polygon
              key={pct}
              points={ringPoints}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
              opacity="0.5"
            />
          )
        })}

        {/* Axis lines */}
        {results.map((_, i) => {
          const end = getAxisEnd(i)
          return (
            <line
              key={i}
              x1={centre}
              y1={centre}
              x2={end.x}
              y2={end.y}
              stroke="var(--border)"
              strokeWidth="1"
              opacity="0.6"
            />
          )
        })}

        {/* Score polygon */}
        <motion.polygon
          points={polygonPoints}
          fill="var(--amber)"
          fillOpacity="0.25"
          stroke="var(--amber)"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ transformOrigin: `${centre}px ${centre}px` }}
        />

        {/* Data points */}
        {results.map((r, i) => {
          const p = getPoint(i, r.score)
          return (
            <motion.circle
              key={r.id}
              cx={p.x}
              cy={p.y}
              r="4"
              fill="var(--amber)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.05 }}
            />
          )
        })}

        {/* Centre label */}
        <text
          x={centre}
          y={centre}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="10"
          fill="var(--text-secondary)"
          opacity="0.6"
        >
          Readiness Profile
        </text>

        {/* Axis labels */}
        {results.map((r, i) => {
          const pos = getLabelPos(i)
          const isGap = r.score <= gapLabelThreshold
          const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2
          const isLeft = Math.cos(angle) < -0.1
          const anchor =
            Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : isLeft ? 'end' : 'start'

          return (
            <g key={r.id}>
              <text
                x={pos.x}
                y={pos.y - 6}
                textAnchor={anchor}
                fontSize="11"
                fontWeight={isGap ? 'bold' : 'normal'}
                fill={isGap ? 'var(--amber)' : 'var(--text-primary)'}
              >
                {r.shortName}
              </text>
              <text
                x={pos.x}
                y={pos.y + 8}
                textAnchor={anchor}
                fontSize="10"
                fill={isGap ? 'var(--amber)' : 'var(--text-secondary)'}
              >
                {r.score}%
              </text>
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      <div
        className="flex items-center gap-2 mt-2 text-xs"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span style={{ color: 'var(--amber)', fontWeight: 'bold' }}>▲ Highlighted</span>
        <span>= priority gap areas</span>
      </div>
    </div>
  )
}

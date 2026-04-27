'use client'
import { motion } from 'framer-motion'
import type { CategoryResult, PartnerSummary } from '@/types/assessment'

interface Props {
  results: CategoryResult[]
  partner?: PartnerSummary | null
  ownSector?: 'public' | 'private'
  size?: number
}

export default function SpiderDiagram({ results, partner, ownSector, size = 400 }: Props) {
  const centre = size / 2
  const maxRadius = size * 0.38
  const numAxes = results.length

  function getPoint(index: number, score: number) {
    const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2
    const r = maxRadius * (score / 100)
    return { x: centre + r * Math.cos(angle), y: centre + r * Math.sin(angle) }
  }

  function getAxisEnd(index: number) {
    const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2
    return { x: centre + maxRadius * Math.cos(angle), y: centre + maxRadius * Math.sin(angle) }
  }

  function getLabelPos(index: number) {
    const angle = (index * 2 * Math.PI) / numAxes - Math.PI / 2
    const r = maxRadius + 30
    return { x: centre + r * Math.cos(angle), y: centre + r * Math.sin(angle) }
  }

  const ownPoints = results.map((r, i) => {
    const p = getPoint(i, r.score)
    return `${p.x},${p.y}`
  }).join(' ')

  const partnerPoints = partner
    ? results.map((r, i) => {
        const ps = partner.categoryResults.find(c => c.id === r.id)?.score ?? 0
        const p = getPoint(i, ps)
        return `${p.x},${p.y}`
      }).join(' ')
    : null

  const rings = [25, 50, 75]
  // Ring label nudge: place slightly right of the 12-o'clock point on each ring
  const labelNudge = 5

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-sm md:max-w-md"
      >
        {/* Reference rings + % labels */}
        {rings.map(pct => {
          const ringPts = results.map((_, i) => {
            const p = getPoint(i, pct)
            return `${p.x},${p.y}`
          }).join(' ')
          // 12-o'clock point on this ring
          const labelY = centre - maxRadius * (pct / 100)

          return (
            <g key={pct}>
              <polygon
                points={ringPts}
                fill="none"
                stroke="rgba(160,185,230,0.5)"
                strokeWidth="1.2"
              />
              {/* % label, nudged right of the top vertex */}
              <text
                x={centre + labelNudge}
                y={labelY + 3}
                fontSize="9"
                fill="rgba(160,185,230,0.75)"
                textAnchor="start"
              >
                {pct}%
              </text>
            </g>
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
              stroke="rgba(160,185,230,0.4)"
              strokeWidth="1"
            />
          )
        })}

        {/* Partner polygon (dashed blue, drawn under own) */}
        {partnerPoints && (
          <motion.polygon
            points={partnerPoints}
            fill="#3b82f6"
            fillOpacity="0.12"
            stroke="#60a5fa"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeDasharray="5 3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            style={{ transformOrigin: `${centre}px ${centre}px` }}
          />
        )}

        {/* Own score polygon (amber, solid) */}
        <motion.polygon
          points={ownPoints}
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

        {/* Partner dots */}
        {partner && results.map((r, i) => {
          const ps = partner.categoryResults.find(c => c.id === r.id)?.score ?? 0
          const p = getPoint(i, ps)
          return (
            <motion.circle
              key={r.id + '-p'}
              cx={p.x}
              cy={p.y}
              r="3.5"
              fill="#60a5fa"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.05 }}
            />
          )
        })}

        {/* Own dots */}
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
          fontSize="9"
          fill="rgba(160,185,230,0.5)"
        >
          0%
        </text>

        {/* Axis labels: shortName + own score (+ partner score if present) */}
        {results.map((r, i) => {
          const pos = getLabelPos(i)
          const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2
          const isLeft = Math.cos(angle) < -0.1
          const anchor = Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : isLeft ? 'end' : 'start'
          const ps = partner?.categoryResults.find(c => c.id === r.id)?.score
          const hasPartner = ps !== undefined

          return (
            <g key={r.id}>
              <text
                x={pos.x}
                y={pos.y - (hasPartner ? 12 : 6)}
                textAnchor={anchor}
                fontSize="11"
                fontWeight={r.isGap ? 'bold' : 'normal'}
                fill={r.isGap ? 'var(--amber)' : 'var(--text-primary)'}
              >
                {r.shortName}
              </text>
              {/* Own score in amber */}
              <text
                x={pos.x}
                y={pos.y + (hasPartner ? 1 : 8)}
                textAnchor={anchor}
                fontSize="10"
                fill="var(--amber)"
              >
                {r.score}%
              </text>
              {/* Partner score in blue */}
              {hasPartner && (
                <text
                  x={pos.x}
                  y={pos.y + 14}
                  textAnchor={anchor}
                  fontSize="10"
                  fill="#60a5fa"
                >
                  {ps}%
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      {partner ? (
        <div className="flex items-center gap-5 mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
          <div className="flex items-center gap-1.5">
            <svg width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke="var(--amber)" strokeWidth="2" /></svg>
            <span>{ownSector === 'public' ? 'Public sector' : ownSector === 'private' ? 'Private sector' : 'Your'} scores</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 2" /></svg>
            <span>{partner.sector === 'public' ? 'Public sector' : 'Private sector'} partner</span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
          <span style={{ color: 'var(--amber)', fontWeight: 'bold' }}>▲ Highlighted</span>
          <span>= priority gap areas</span>
        </div>
      )}
    </div>
  )
}


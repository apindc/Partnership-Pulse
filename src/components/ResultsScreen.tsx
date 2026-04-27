'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { AssessmentResult, GuidanceItem, PartnerSummary } from '@/types/assessment'
import { GLOSSARY } from '@/data/glossary'
import SpiderDiagram from './SpiderDiagram'

interface Props {
  result: AssessmentResult
  visionStatement: string
  partnershipCode: string
  partner?: PartnerSummary | null
}

const TIER_COLOURS: Record<string, string> = {
  Foundational: '#ef4444',
  Developing: '#f97316',
  Proficient: '#3b82f6',
  'Partnership-Ready': '#22c55e',
}

function encodeResult(result: AssessmentResult, visionStatement: string): string {
  const data: PartnerSummary = {
    sector: result.sector,
    overallScore: result.overallScore,
    tier: result.tier,
    categoryResults: result.categoryResults.map(r => ({
      id: r.id,
      shortName: r.shortName,
      name: r.name,
      score: r.score,
    })),
  }
  return btoa(JSON.stringify(data))
}

function combinedAlignmentLabel(myScore: number, partnerScore: number, avgDiff: number): {
  label: string; colour: string
} {
  const avg = (myScore + partnerScore) / 2
  if (avg >= 75 && avgDiff <= 15) return { label: 'Highly Aligned', colour: '#22c55e' }
  if (avg >= 60 && avgDiff <= 25) return { label: 'Good Alignment', colour: '#3b82f6' }
  if (avg >= 45) return { label: 'Developing Alignment', colour: '#f97316' }
  return { label: 'Needs Foundation Work', colour: '#ef4444' }
}

export default function ResultsScreen({ result, visionStatement, partnershipCode, partner }: Props) {
  const [guidance, setGuidance] = useState<GuidanceItem[]>([])
  const [loadingGuidance, setLoadingGuidance] = useState(true)
  const [guidanceError, setGuidanceError] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetch('/api/guidance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sector: result.sector,
          categoryResults: result.categoryResults,
          overallScore: result.overallScore,
          tier: result.tier,
          visionStatement,
        }),
      })
        .then(r => r.json())
        .then(data => {
          if (data.guidance) setGuidance(data.guidance)
          else setGuidanceError(true)
        })
        .catch(() => setGuidanceError(true))
        .finally(() => setLoadingGuidance(false))
    }, 500)
    return () => clearTimeout(timeout)
  }, [result, visionStatement])

  function handleShare() {
    const encoded = encodeResult(result, visionStatement)
    const url = `${window.location.origin}/?partner=${encoded}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  const gapResults = [...result.categoryResults].sort((a, b) => a.score - b.score).slice(0, 3)
  const relevantGlossary = GLOSSARY.filter(term =>
    gapResults.some(g => term.categories.includes(g.id))
  ).slice(0, 6)

  const sectorLabel = result.sector === 'public' ? 'Public Sector' : 'Private Sector'
  const otherSector = result.sector === 'public' ? 'private sector' : 'public sector'

  // Combined score stats
  const avgCatDiff = partner
    ? result.categoryResults.reduce((sum, r) => {
        const ps = partner.categoryResults.find(c => c.id === r.id)?.score ?? 0
        return sum + Math.abs(r.score - ps)
      }, 0) / result.categoryResults.length
    : 0
  const alignment = partner
    ? combinedAlignmentLabel(result.overallScore, partner.overallScore, avgCatDiff)
    : null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen px-6 pt-20 pb-16"
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
            {sectorLabel} · Your readiness to partner with the {otherSector}
          </p>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Your Partnership Readiness Report
          </h1>
        </div>

        {/* Score Hero */}
        <div
          className="rounded-2xl p-8 text-center mb-8 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-7xl font-bold mb-3"
            style={{ color: 'var(--amber)' }}
          >
            {result.overallScore}%
          </motion.div>
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold"
            style={{
              backgroundColor: TIER_COLOURS[result.tier] + '22',
              color: TIER_COLOURS[result.tier],
            }}
          >
            {result.tier}
          </span>
        </div>

        {/* Spider Diagram */}
        <div
          className="rounded-2xl p-6 mb-8 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <h2 className="text-lg font-bold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>
            {partner ? 'Combined Readiness Profile' : 'Readiness Profile'}
          </h2>
          <SpiderDiagram
            results={result.categoryResults}
            partner={partner}
            ownSector={result.sector}
          />
        </div>

        {/* Combined Score Panel — shown when partner data is loaded */}
        {partner && alignment && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-6 mb-8 border-2"
            style={{ borderColor: alignment.colour + '55', backgroundColor: 'var(--bg-card)' }}
          >
            <h2 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              Combined Partnership Score
            </h2>
            <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
              Both partners have completed the assessment
            </p>

            {/* Score comparison */}
            <div className="flex items-center justify-around mb-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-1" style={{ color: 'var(--amber)' }}>
                  {result.overallScore}%
                </div>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {sectorLabel}
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-2xl font-bold px-4 py-2 rounded-full"
                  style={{ backgroundColor: alignment.colour + '22', color: alignment.colour }}
                >
                  {alignment.label}
                </div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  avg. {Math.round(avgCatDiff)}% spread across categories
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-1" style={{ color: '#60a5fa' }}>
                  {partner.overallScore}%
                </div>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {partner.sector === 'public' ? 'Public Sector' : 'Private Sector'}
                </div>
              </div>
            </div>

            {/* Per-category comparison bars */}
            <div className="space-y-3">
              {result.categoryResults.map(cat => {
                const ps = partner.categoryResults.find(c => c.id === cat.id)?.score ?? 0
                const diff = Math.abs(cat.score - ps)
                return (
                  <div key={cat.id}>
                    <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
                      <span>{cat.shortName}</span>
                      <span style={{ color: diff > 25 ? '#f97316' : 'var(--text-secondary)' }}>
                        {diff > 25 ? `⚠ ${diff}% gap` : `${diff}% diff`}
                      </span>
                    </div>
                    <div className="relative h-5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                      {/* Own bar */}
                      <motion.div
                        className="absolute top-0 left-0 h-full rounded-full opacity-70"
                        style={{ backgroundColor: 'var(--amber)' }}
                        initial={{ width: 0 }}
                        animate={{ width: `${cat.score}%` }}
                        transition={{ duration: 0.6 }}
                      />
                      {/* Partner bar (thinner, overlaid) */}
                      <motion.div
                        className="absolute bottom-0 left-0 h-2 rounded-full opacity-80"
                        style={{ backgroundColor: '#60a5fa' }}
                        initial={{ width: 0 }}
                        animate={{ width: `${ps}%` }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                      />
                    </div>
                    <div className="flex justify-between text-xs mt-0.5">
                      <span style={{ color: 'var(--amber)' }}>{cat.score}%</span>
                      <span style={{ color: '#60a5fa' }}>{ps}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Category Breakdown */}
        <div
          className="rounded-2xl p-6 mb-8 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <h2 className="text-lg font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            Category Breakdown
          </h2>
          <div className="space-y-4">
            {result.categoryResults.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {cat.name}
                    </span>
                    {cat.isStrength && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#22c55e22', color: '#22c55e' }}>
                        Strength
                      </span>
                    )}
                    {cat.isGap && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--amber-light)', color: 'var(--amber)' }}>
                        Gap
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-bold" style={{ color: cat.isGap ? 'var(--amber)' : 'var(--text-secondary)' }}>
                    {cat.score}% · {cat.level}
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: cat.isGap ? 'var(--amber)' : 'var(--navy-light)' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.score}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Guidance */}
        <div
          className="rounded-2xl p-6 mb-8 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <h2 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Your Personalised Guidance
          </h2>
          <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            Based on your three lowest-scoring areas
          </p>

          {loadingGuidance ? (
            <div className="flex items-center gap-3 py-8 justify-center">
              <div
                className="w-5 h-5 rounded-full border-2 animate-spin"
                style={{ borderColor: 'var(--amber)', borderTopColor: 'transparent' }}
              />
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Generating your personalised guidance...
              </span>
            </div>
          ) : guidanceError ? (
            <div className="text-center py-6">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Add your ANTHROPIC_API_KEY to .env.local to enable AI guidance.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {guidance.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-xl border-l-4"
                  style={{ backgroundColor: 'var(--bg-input)', borderLeftColor: 'var(--amber)' }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{item.category}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--amber-light)', color: 'var(--amber)' }}>
                      {item.score}%
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-3" style={{ color: 'var(--amber)' }}>{item.headline}</p>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>{item.explanation}</p>
                  <p className="text-sm mb-4 italic" style={{ color: 'var(--text-secondary)' }}>Example: {item.example}</p>
                  <div className="space-y-2">
                    {item.actions.map((action, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm">
                        <span style={{ color: 'var(--amber)' }}>→</span>
                        <span style={{ color: 'var(--text-primary)' }}>{action}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Glossary */}
        {relevantGlossary.length > 0 && (
          <div
            className="rounded-2xl p-6 mb-8 border"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <h2 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Key Terms for Your Gaps
            </h2>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              Plain-language definitions for terms relevant to your lowest-scoring areas
            </p>
            <div className="space-y-4">
              {relevantGlossary.map((term, i) => (
                <div key={i}>
                  <span className="font-semibold text-sm" style={{ color: 'var(--amber)' }}>{term.term}</span>
                  <span className="text-sm ml-2" style={{ color: 'var(--text-secondary)' }}>— {term.definition}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Share / Combined Score CTA */}
        <div
          className="rounded-2xl p-6 border-2"
          style={{ borderColor: 'var(--amber)', backgroundColor: 'var(--amber-light)' }}
        >
          {partner ? (
            <>
              <h2 className="text-base font-bold mb-2" style={{ color: 'var(--navy)' }}>
                Share your updated results
              </h2>
              <p className="text-sm mb-4" style={{ color: 'var(--navy)' }}>
                Copy a new link to share your latest scores with your counterpart.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-base font-bold mb-2" style={{ color: 'var(--navy)' }}>
                Compare scores with your counterpart
              </h2>
              <p className="text-sm mb-4" style={{ color: 'var(--navy)' }}>
                Share your results link with your partner. When they open it, they&apos;ll see both scores side-by-side on the same diagram — no account needed.
              </p>
            </>
          )}
          <button
            onClick={handleShare}
            className="w-full py-3 rounded-full font-bold text-sm transition-all"
            style={{ backgroundColor: 'var(--navy)', color: 'var(--amber)' }}
          >
            {copied ? '✓ Link copied to clipboard!' : 'Copy my results link'}
          </button>
          {partnershipCode && (
            <p className="text-xs mt-3 text-center" style={{ color: 'var(--navy)' }}>
              Partnership Code: <strong>{partnershipCode}</strong>
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

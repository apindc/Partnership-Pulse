'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { AssessmentResult, GuidanceItem } from '@/types/assessment'
import { GLOSSARY } from '@/data/glossary'
import SpiderDiagram from './SpiderDiagram'

interface Props {
  result: AssessmentResult
  visionStatement: string
  partnershipCode: string
}

const TIER_COLOURS: Record<string, string> = {
  Foundational: '#ef4444',
  Developing: '#f97316',
  Proficient: '#3b82f6',
  'Partnership-Ready': '#22c55e',
}

export default function ResultsScreen({ result, visionStatement, partnershipCode }: Props) {
  const [guidance, setGuidance] = useState<GuidanceItem[]>([])
  const [loadingGuidance, setLoadingGuidance] = useState(true)
  const [guidanceError, setGuidanceError] = useState(false)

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

  const gapResults = [...result.categoryResults]
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)

  const relevantGlossary = GLOSSARY.filter(term =>
    gapResults.some(g => term.categories.includes(g.id))
  ).slice(0, 6)

  const sectorLabel = result.sector === 'public' ? 'Public Sector' : 'Private Sector'
  const otherSector = result.sector === 'public' ? 'private sector' : 'public sector'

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
          <h2
            className="text-lg font-bold mb-6 text-center"
            style={{ color: 'var(--text-primary)' }}
          >
            Readiness Profile
          </h2>
          <SpiderDiagram results={result.categoryResults} />
        </div>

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
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: '#22c55e22', color: '#22c55e' }}
                      >
                        Strength
                      </span>
                    )}
                    {cat.isGap && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--amber-light)',
                          color: 'var(--amber)',
                        }}
                      >
                        Gap
                      </span>
                    )}
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: cat.isGap ? 'var(--amber)' : 'var(--text-secondary)',
                    }}
                  >
                    {cat.score}% · {cat.level}
                  </span>
                </div>
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--border)' }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: cat.isGap ? 'var(--amber)' : 'var(--navy-light)',
                    }}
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
                className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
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
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderLeftColor: 'var(--amber)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {item.category}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'var(--amber-light)',
                        color: 'var(--amber)',
                      }}
                    >
                      {item.score}%
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-3" style={{ color: 'var(--amber)' }}>
                    {item.headline}
                  </p>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {item.explanation}
                  </p>
                  <p className="text-sm mb-4 italic" style={{ color: 'var(--text-secondary)' }}>
                    Example: {item.example}
                  </p>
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
                  <span className="font-semibold text-sm" style={{ color: 'var(--amber)' }}>
                    {term.term}
                  </span>
                  <span className="text-sm ml-2" style={{ color: 'var(--text-secondary)' }}>
                    — {term.definition}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Combined Score CTA */}
        <div
          className="rounded-2xl p-6 border-2"
          style={{ borderColor: 'var(--amber)', backgroundColor: 'var(--amber-light)' }}
        >
          <h2 className="text-base font-bold mb-2" style={{ color: 'var(--navy)' }}>
            Unlock Your Combined Partnership Readiness Score
          </h2>
          {partnershipCode ? (
            <p className="text-sm" style={{ color: 'var(--navy)' }}>
              You entered Partnership Code: <strong>{partnershipCode}</strong>. Once your
              counterpart completes their assessment with the same code, your Combined Score will
              be available.
            </p>
          ) : (
            <p className="text-sm" style={{ color: 'var(--navy)' }}>
              Share a Partnership Code with your counterpart and ask them to enter it when they
              take the assessment. When both parties have completed it, you&apos;ll unlock a
              combined view showing both your scores, side-by-side vision statements, and
              AI-generated partnership scenarios.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

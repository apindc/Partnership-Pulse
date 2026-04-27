'use client'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GLOSSARY, type GlossaryTerm } from '@/data/glossary'

type WorldFilter = 'all' | 'private' | 'public' | 'shared'

interface Props {
  onBack: () => void
}

const WORLD_LABELS: Record<string, string> = {
  private: 'Private sector world',
  public:  'Public sector world',
  shared:  'Shared / cross-sector',
}

const UNFAMILIAR_LABELS: Record<string, string> = {
  private: 'Private sector',
  public:  'Public sector',
  both:    'Both sectors',
}

function TermCard({ term }: { term: GlossaryTerm }) {
  const [expanded, setExpanded] = useState(false)
  const worldColor = term.world === 'private' ? '#60a5fa' : term.world === 'public' ? '#34d399' : '#a78bfa'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
      onClick={() => setExpanded(e => !e)}
      style={{
        backgroundColor: 'var(--bg-card)',
        border: `1px solid ${term.flagged ? 'rgba(245,158,11,0.4)' : 'var(--border)'}`,
        borderRadius: '10px',
        padding: '14px 16px',
        cursor: 'pointer',
        transition: 'border-color 0.2s',
      }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            style={{
              color: term.flagged ? 'var(--amber)' : 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            {term.flagged && <span style={{ marginRight: 5 }}>⚠</span>}
            {term.term}
          </span>
          {/* World badge */}
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              padding: '2px 7px',
              borderRadius: '20px',
              color: worldColor,
              backgroundColor: `${worldColor}18`,
              border: `1px solid ${worldColor}40`,
              whiteSpace: 'nowrap',
            }}
          >
            {WORLD_LABELS[term.world]}
          </span>
        </div>
        {/* Expand chevron */}
        <span
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            marginTop: 2,
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
            flexShrink: 0,
          }}
        >
          ▾
        </span>
      </div>

      {/* Unfamiliar-to tag */}
      <div style={{ marginTop: 6, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
        Often unfamiliar to:{' '}
        <span style={{ color: 'var(--amber)', fontWeight: 600 }}>
          {UNFAMILIAR_LABELS[term.unfamiliarTo]}
        </span>
      </div>

      {/* Definition (collapsed: 2-line preview; expanded: full) */}
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="full"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <p
              style={{
                marginTop: 10,
                fontSize: '0.875rem',
                lineHeight: 1.65,
                color: 'var(--text-primary)',
              }}
            >
              {term.definition}
            </p>
          </motion.div>
        ) : (
          <p
            key="preview"
            style={{
              marginTop: 8,
              fontSize: '0.85rem',
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {term.definition}
          </p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function LexiconScreen({ onBack }: Props) {
  const [query, setQuery] = useState('')
  const [worldFilter, setWorldFilter] = useState<WorldFilter>('all')
  const [flaggedOnly, setFlaggedOnly] = useState(false)

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return GLOSSARY.filter(term => {
      if (worldFilter !== 'all' && term.world !== worldFilter) return false
      if (flaggedOnly && !term.flagged) return false
      if (!q) return true
      return term.term.toLowerCase().includes(q) || term.definition.toLowerCase().includes(q)
    })
  }, [query, worldFilter, flaggedOnly])

  const filterTabs: { id: WorldFilter; label: string }[] = [
    { id: 'all',     label: 'All terms' },
    { id: 'private', label: 'Private sector' },
    { id: 'public',  label: 'Public sector' },
    { id: 'shared',  label: 'Cross-sector' },
  ]

  return (
    <motion.div
      key="lexicon"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
      style={{ paddingTop: '5rem', paddingBottom: '3rem', minHeight: '100vh' }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '1.5rem',
            padding: 0,
          }}
        >
          ← Back
        </button>

        {/* Title */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h1
            style={{
              fontSize: 'clamp(1.6rem, 4vw, 2.25rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: 6,
            }}
          >
            Key Terms
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Terminology that trips up partnerships. Private and public sector professionals often use
            different words for the same concept — or the same word for very different things.{' '}
            <span style={{ color: 'var(--amber)', fontWeight: 600 }}>⚠ Flagged terms</span> are the
            most common sources of misunderstanding.
          </p>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '1rem' }}>
          <span
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              pointerEvents: 'none',
            }}
          >
            🔍
          </span>
          <input
            type="text"
            placeholder="Search terms or definitions…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 36px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              fontSize: '0.9rem',
              color: 'var(--text-primary)',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                lineHeight: 1,
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter row */}
        <div className="flex items-center gap-2 flex-wrap" style={{ marginBottom: '0.75rem' }}>
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setWorldFilter(tab.id)}
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: 20,
                border: '1px solid',
                cursor: 'pointer',
                transition: 'all 0.15s',
                borderColor: worldFilter === tab.id ? 'var(--amber)' : 'var(--border)',
                backgroundColor: worldFilter === tab.id ? 'rgba(245,158,11,0.12)' : 'transparent',
                color: worldFilter === tab.id ? 'var(--amber)' : 'var(--text-secondary)',
              }}
            >
              {tab.label}
            </button>
          ))}

          {/* Flagged-only toggle */}
          <button
            onClick={() => setFlaggedOnly(f => !f)}
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              padding: '5px 12px',
              borderRadius: 20,
              border: '1px solid',
              cursor: 'pointer',
              transition: 'all 0.15s',
              borderColor: flaggedOnly ? 'var(--amber)' : 'var(--border)',
              backgroundColor: flaggedOnly ? 'rgba(245,158,11,0.12)' : 'transparent',
              color: flaggedOnly ? 'var(--amber)' : 'var(--text-secondary)',
              marginLeft: 'auto',
            }}
          >
            ⚠ Trip-wires only
          </button>
        </div>

        {/* Results count */}
        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Showing {filtered.length} of {GLOSSARY.length} terms
        </p>

        {/* Term cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {filtered.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ color: 'var(--text-secondary)', textAlign: 'center', paddingTop: '2rem' }}
            >
              No terms match your search.
            </motion.p>
          ) : (
            filtered.map(term => <TermCard key={term.term} term={term} />)
          )}
        </div>

      </div>
    </motion.div>
  )
}

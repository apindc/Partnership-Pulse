'use client'
import { motion } from 'framer-motion'

interface HeaderProps {
  showProgress?: boolean
  progress?: number // 0-1
  onLexicon?: () => void
}

export default function Header({ showProgress = false, progress = 0, onLexicon }: HeaderProps) {
  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 border-b"
        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
      >
        <span className="text-lg font-bold" style={{ color: 'var(--amber)' }}>
          Partnership Pulse
        </span>

        {onLexicon && (
          <button
            onClick={onLexicon}
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              padding: '5px 13px',
              borderRadius: 20,
              border: '1px solid var(--border)',
              background: 'transparent',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--amber)'
              el.style.color = 'var(--amber)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--border)'
              el.style.color = 'var(--text-secondary)'
            }}
          >
            Key Terms
          </button>
        )}
      </header>
      {showProgress && (
        <div className="fixed top-14 left-0 right-0 z-40 h-1.5" style={{ backgroundColor: 'var(--border)' }}>
          <motion.div
            className="h-full"
            style={{ backgroundColor: 'var(--amber)' }}
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}
    </>
  )
}

'use client'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface HeaderProps {
  showProgress?: boolean
  progress?: number // 0-1
  onLexicon?: () => void
}

export default function Header({ showProgress = false, progress = 0, onLexicon }: HeaderProps) {
  const [isDark, setIsDark] = useState(true)

  // Initialise from localStorage on mount (default: dark)
  useEffect(() => {
    const saved = localStorage.getItem('pp_theme')
    const dark = saved ? saved === 'dark' : true
    setIsDark(dark)
    document.documentElement.classList.toggle('dark', dark)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('pp_theme', next ? 'dark' : 'light')
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 border-b"
        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
      >
        <span className="text-lg font-bold" style={{ color: 'var(--amber)' }}>
          Partnership Pulse
        </span>

        <div className="flex items-center gap-2">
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

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid var(--border)',
              background: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              transition: 'border-color 0.15s',
              flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--amber)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            {isDark ? '☀' : '🌙'}
          </button>
        </div>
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

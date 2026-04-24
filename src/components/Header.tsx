'use client'
import { motion } from 'framer-motion'

interface HeaderProps {
  showProgress?: boolean
  progress?: number // 0-1
}

export default function Header({ showProgress = false, progress = 0 }: HeaderProps) {
  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-6 border-b"
        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
      >
        <span className="text-lg font-bold" style={{ color: 'var(--amber)' }}>
          Partnership Pulse
        </span>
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

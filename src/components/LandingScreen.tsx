'use client'
import { motion } from 'framer-motion'

interface Props {
  onStart: () => void
}

export default function LandingScreen({ onStart }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 text-center pt-14"
    >
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <div
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-8"
            style={{ backgroundColor: 'var(--amber-light)', color: 'var(--navy)' }}
          >
            UK Public-Private Partnerships
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold leading-tight mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          Do you really understand{' '}
          <span style={{ color: 'var(--amber)' }}>the other side?</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg leading-relaxed mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          Partnership Pulse assesses how well you understand your public-private partnership
          counterpart — and gives you an AI-powered guide to close the gaps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {['~8 minutes', '7 dimensions', 'Personalised AI guidance', 'Spider diagram results'].map(pill => (
            <span
              key={pill}
              className="px-4 py-2 rounded-full text-sm font-medium border"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              {pill}
            </span>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="px-10 py-4 rounded-full text-base font-bold transition-all"
          style={{ backgroundColor: 'var(--amber)', color: 'var(--navy)' }}
        >
          Begin Assessment
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-sm"
          style={{ color: 'var(--text-secondary)' }}
        >
          Built for UK public-private partnerships in real estate development
        </motion.p>
      </div>
    </motion.div>
  )
}

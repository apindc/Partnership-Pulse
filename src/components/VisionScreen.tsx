'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface Props {
  firstName: string
  onComplete: (vision: string) => void
}

export default function VisionScreen({ firstName, onComplete }: Props) {
  const [vision, setVision] = useState('')
  const isValid = vision.trim().length >= 50

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 pt-14"
    >
      <div className="max-w-lg mx-auto w-full">
        <div
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-6"
          style={{ backgroundColor: 'var(--amber-light)', color: 'var(--navy)' }}
        >
          Not part of the assessment
        </div>

        <h2 className="text-3xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          Before you begin, {firstName}
        </h2>
        <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
          There are no right or wrong answers here.
        </p>

        <p className="text-lg font-medium mb-6" style={{ color: 'var(--text-primary)' }}>
          In your own words, what are you hoping this partnership will achieve? What does success
          look like to you?
        </p>

        <textarea
          value={vision}
          onChange={e => setVision(e.target.value.slice(0, 400))}
          placeholder="Describe your vision for this partnership..."
          rows={5}
          className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 resize-none transition-all"
          style={{
            backgroundColor: 'var(--bg-input)',
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
        />
        <div className="flex justify-between mt-1">
          <span
            className="text-xs"
            style={{ color: vision.length < 50 ? 'var(--amber)' : 'var(--grey-mid)' }}
          >
            {vision.length < 50 ? `${50 - vision.length} more characters needed` : ''}
          </span>
          <span className="text-xs" style={{ color: 'var(--grey-mid)' }}>
            {vision.length}/400
          </span>
        </div>

        <p className="mt-4 text-xs" style={{ color: 'var(--grey-mid)' }}>
          Your answer will be shown alongside your counterpart&apos;s when you unlock your Combined
          Partnership Readiness Score.
        </p>

        <motion.button
          whileHover={{ scale: isValid ? 1.02 : 1 }}
          whileTap={{ scale: isValid ? 0.98 : 1 }}
          onClick={() => isValid && onComplete(vision)}
          disabled={!isValid}
          className="w-full mt-8 py-4 rounded-full font-bold transition-all"
          style={{
            backgroundColor: isValid ? 'var(--amber)' : 'var(--border)',
            color: isValid ? 'var(--navy)' : 'var(--text-secondary)',
            cursor: isValid ? 'pointer' : 'not-allowed',
          }}
        >
          Start Assessment
        </motion.button>
      </div>
    </motion.div>
  )
}

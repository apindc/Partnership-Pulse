'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import type { Question } from '@/types/assessment'
import { shuffleOptions } from '@/lib/scoring'

interface Props {
  questions: Question[]
  currentIndex: number
  answers: Record<string, number>
  onAnswer: (questionId: string, value: number) => void
  onPrevious: () => void
  onRestart: () => void
  onSkipToEnd: () => void
}

export default function QuestionScreen({
  questions,
  currentIndex,
  answers,
  onAnswer,
  onPrevious,
  onRestart,
  onSkipToEnd,
}: Props) {
  const question = questions[currentIndex]
  const [direction, setDirection] = useState(1)
  // Prevent double-advance: lock briefly after selection until the next question appears
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Reset transition lock whenever the question changes
  useEffect(() => {
    setIsTransitioning(false)
  }, [currentIndex])

  const shuffled = shuffleOptions(question.options, currentIndex * 7919)
  const selectedValue = answers[question.id]

  const handleAnswer = (value: number) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setDirection(1)
    onAnswer(question.id, value)
  }

  const handlePrevious = () => {
    setDirection(-1)
    onPrevious()
  }

  return (
    <div className="flex flex-col min-h-screen px-6 pt-20 pb-6">
      <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col justify-center">
        <p className="text-sm text-center mb-6" style={{ color: 'var(--text-secondary)' }}>
          Question {currentIndex + 1} of {questions.length}
        </p>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={question.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.25 }}
          >
            <h2
              className="text-xl md:text-2xl font-semibold text-center mb-8 leading-relaxed"
              style={{ color: 'var(--amber)' }}
            >
              {question.text}
            </h2>

            <div className="space-y-3">
              {shuffled.map((option, i) => (
                <motion.button
                  key={option.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: isTransitioning ? 1 : 1.01 }}
                  whileTap={{ scale: isTransitioning ? 1 : 0.99 }}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full p-4 rounded-xl text-left text-sm border-2 transition-all"
                  style={{
                    backgroundColor:
                      selectedValue === option.value ? 'var(--amber-light)' : 'var(--bg-card)',
                    borderColor:
                      selectedValue === option.value ? 'var(--amber)' : 'var(--border)',
                    color: 'var(--text-primary)',
                    cursor: isTransitioning ? 'default' : 'pointer',
                  }}
                >
                  {option.text}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          <div className="flex gap-4">
            {currentIndex > 0 && (
              <button
                onClick={handlePrevious}
                className="text-sm transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                ← Previous
              </button>
            )}
            {currentIndex > 0 && (
              <button
                onClick={onRestart}
                className="text-sm transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                ↺ Start from beginning
              </button>
            )}
          </div>
          <button
            onClick={onSkipToEnd}
            className="text-sm transition-colors"
            style={{ color: 'var(--text-secondary)', opacity: 0.45 }}
            title="Fill remaining questions with middle answers and go to results (test shortcut)"
          >
            Skip to results →
          </button>
        </div>
      </div>
    </div>
  )
}

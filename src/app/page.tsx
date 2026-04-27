'use client'
import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Screen, Sector, UserInfo, AssessmentResult, PartnerSummary } from '@/types/assessment'
import { publicQuestions } from '@/data/questions-public'
import { privateQuestions } from '@/data/questions-private'
import { calculateResults } from '@/lib/scoring'
import Header from '@/components/Header'
import LandingScreen from '@/components/LandingScreen'
import SectorSelection from '@/components/SectorSelection'
import OnboardingScreen from '@/components/OnboardingScreen'
import VisionScreen from '@/components/VisionScreen'
import QuestionScreen from '@/components/QuestionScreen'
import ResultsScreen from '@/components/ResultsScreen'

export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [sector, setSector] = useState<Sector | null>(null)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [visionStatement, setVisionStatement] = useState('')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [partner, setPartner] = useState<PartnerSummary | null>(null)

  const questions = sector === 'public' ? publicQuestions : privateQuestions

  // Parse URL params on mount: ?demo=true and ?partner=<base64>
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)

    // Decode partner data if present
    const partnerParam = params.get('partner')
    if (partnerParam) {
      try {
        const decoded: PartnerSummary = JSON.parse(atob(partnerParam))
        setPartner(decoded)
      } catch {
        // malformed param — ignore
      }
    }

    if (!params.get('demo')) return
    const demoSector: Sector = 'private'
    const qs = privateQuestions
    const demoAnswers: Record<string, number> = {}
    qs.forEach((q, i) => { demoAnswers[q.id] = (i % 4) + 1 })
    const demoResult = calculateResults(demoAnswers, qs, demoSector)
    setSector(demoSector)
    setUserInfo({ firstName: 'Alex', email: 'alex@test.com', organisation: 'Arup', role: 'Director', partnershipCode: '' })
    setVisionStatement('To deliver a landmark regeneration scheme that creates 500 homes and genuine community benefit.')
    setAnswers(demoAnswers)
    setResult(demoResult)
    setScreen('results')
  }, [])

  const handleAnswer = (questionId: string, value: number) => {
    const newAnswers = { ...answers, [questionId]: value }
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(i => i + 1)
      } else {
        // Complete
        const res = calculateResults(newAnswers, questions, sector!)
        setResult(res)
        // Save to localStorage
        localStorage.setItem('pp_last_result', JSON.stringify(res))
        setScreen('results')
      }
    }, 350)
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setAnswers({})
    setScreen('assessment')
  }

  const progress =
    questions.length > 0 ? (currentQuestionIndex + 1) / questions.length : 0

  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh' }}>
      <Header showProgress={screen === 'assessment'} progress={progress} />
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <LandingScreen key="landing" onStart={() => setScreen('sector')} />
        )}
        {screen === 'sector' && (
          <SectorSelection
            key="sector"
            onSelect={s => {
              setSector(s)
              setScreen('onboarding')
            }}
          />
        )}
        {screen === 'onboarding' && (
          <OnboardingScreen
            key="onboarding"
            onComplete={info => {
              setUserInfo(info)
              setScreen('vision')
            }}
          />
        )}
        {screen === 'vision' && userInfo && (
          <VisionScreen
            key="vision"
            firstName={userInfo.firstName}
            onComplete={v => {
              setVisionStatement(v)
              setScreen('assessment')
            }}
          />
        )}
        {screen === 'assessment' && (
          <QuestionScreen
            key="assessment"
            questions={questions}
            currentIndex={currentQuestionIndex}
            answers={answers}
            onAnswer={handleAnswer}
            onPrevious={() => setCurrentQuestionIndex(i => Math.max(0, i - 1))}
            onRestart={handleRestart}
          />
        )}
        {screen === 'results' && result && (
          <ResultsScreen
            key="results"
            result={result}
            visionStatement={visionStatement}
            partnershipCode={userInfo?.partnershipCode || ''}
            partner={partner}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

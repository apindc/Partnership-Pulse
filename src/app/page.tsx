'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Screen, Sector, UserInfo, AssessmentResult, PartnerSummary, GuidanceItem } from '@/types/assessment'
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
import LexiconScreen from '@/components/LexiconScreen'

export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [prevScreen, setPrevScreen] = useState<Screen>('landing')
  const [sector, setSector] = useState<Sector | null>(null)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [visionStatement, setVisionStatement] = useState('')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [partner, setPartner] = useState<PartnerSummary | null>(null)

  // Guidance pre-fetch state — populated the moment the last answer lands
  const [guidance, setGuidance] = useState<GuidanceItem[]>([])
  const [guidanceLoading, setGuidanceLoading] = useState(false)
  const [guidanceError, setGuidanceError] = useState(false)

  // Ref to cancel pending answer-advance timeout on re-selection (T2-A)
  const answerTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const questions = sector === 'public' ? publicQuestions : privateQuestions

  // ── Guidance fetch (called as early as possible) ────────────────────────────
  const fetchGuidance = useCallback((res: AssessmentResult, vision: string) => {
    setGuidance([])
    setGuidanceError(false)
    setGuidanceLoading(true)
    fetch('/api/guidance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sector: res.sector,
        categoryResults: res.categoryResults,
        overallScore: res.overallScore,
        tier: res.tier,
        visionStatement: vision,
      }),
    })
      .then(r => r.json())
      .then(data => {
        if (data.guidance) setGuidance(data.guidance)
        else setGuidanceError(true)
      })
      .catch(() => setGuidanceError(true))
      .finally(() => setGuidanceLoading(false))
  }, [])

  // Parse URL params on mount: ?demo=true and ?partner=<base64>
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)

    // Decode and validate partner data if present (T3-C)
    const partnerParam = params.get('partner')
    if (partnerParam) {
      try {
        const decoded = JSON.parse(atob(partnerParam))
        // Validate expected shape before trusting the payload
        if (
          decoded &&
          typeof decoded.overallScore === 'number' &&
          typeof decoded.sector === 'string' &&
          Array.isArray(decoded.categoryResults)
        ) {
          setPartner(decoded as PartnerSummary)
        }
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
    const demoVision = 'To deliver a landmark regeneration scheme that creates 500 homes and genuine community benefit.'
    setSector(demoSector)
    setUserInfo({ firstName: 'Alex', organisation: 'Arup', role: 'Director' })
    setVisionStatement(demoVision)
    setAnswers(demoAnswers)
    setResult(demoResult)
    fetchGuidance(demoResult, demoVision)
    setScreen('results')
  }, [fetchGuidance])

  const navigateTo = (next: Screen) => {
    setPrevScreen(screen)
    setScreen(next)
  }

  // ── Complete the assessment with a final set of answers ─────────────────────
  const completeAssessment = useCallback((finalAnswers: Record<string, number>) => {
    const res = calculateResults(finalAnswers, questions, sector!)
    setResult(res)
    // Fire guidance fetch immediately — runs in parallel with the screen transition
    fetchGuidance(res, visionStatement)
    // Save to database silently — don't block the UX if it fails
    fetch('/api/save-response', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: userInfo?.firstName,
        organisation: userInfo?.organisation,
        role: userInfo?.role,
        sector: res.sector,
        visionStatement,
        overallScore: res.overallScore,
        tier: res.tier,
        categoryResults: res.categoryResults,
        answers: finalAnswers,
      }),
    }).catch(err => console.warn('Could not save response:', err))
    setTimeout(() => {
      setPrevScreen('assessment')
      setScreen('results')
    }, 350)
  }, [questions, sector, visionStatement, fetchGuidance])

  // T2-A: cancel any pending timeout on re-selection; only the last click advances
  const handleAnswer = (questionId: string, value: number) => {
    const newAnswers = { ...answers, [questionId]: value }
    setAnswers(newAnswers)

    if (answerTimeoutRef.current) clearTimeout(answerTimeoutRef.current)
    answerTimeoutRef.current = setTimeout(() => {
      answerTimeoutRef.current = null
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(i => i + 1)
      } else {
        completeAssessment(newAnswers)
      }
    }, 350)
  }

  // ── Skip: fill every unanswered question with a value of 3 and complete ─────
  const handleSkipToEnd = useCallback(() => {
    const skipped = { ...answers }
    questions.forEach(q => {
      if (!skipped[q.id]) skipped[q.id] = 3
    })
    setAnswers(skipped)
    completeAssessment(skipped)
  }, [answers, questions, completeAssessment])

  // T2-F: full reset — back to landing, all state cleared
  const handleRestart = () => {
    if (answerTimeoutRef.current) clearTimeout(answerTimeoutRef.current)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setGuidance([])
    setGuidanceLoading(false)
    setGuidanceError(false)
    setSector(null)
    setUserInfo(null)
    setVisionStatement('')
    setResult(null)
    setScreen('landing')
  }

  // T2-E: progress reaches 100% only when the last question is answered and results load
  const progress = questions.length > 0 ? currentQuestionIndex / questions.length : 0

  const showLexiconButton = screen !== 'lexicon'

  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh' }}>
      <Header
        showProgress={screen === 'assessment'}
        progress={progress}
        onLexicon={showLexiconButton ? () => navigateTo('lexicon') : undefined}
      />
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <LandingScreen key="landing" onStart={() => navigateTo('sector')} />
        )}
        {screen === 'sector' && (
          <SectorSelection
            key="sector"
            onSelect={s => {
              setSector(s)
              navigateTo('onboarding')
            }}
          />
        )}
        {screen === 'onboarding' && (
          <OnboardingScreen
            key="onboarding"
            onComplete={info => {
              setUserInfo(info)
              navigateTo('vision')
            }}
          />
        )}
        {screen === 'vision' && userInfo && (
          <VisionScreen
            key="vision"
            firstName={userInfo.firstName}
            onComplete={v => {
              setVisionStatement(v)
              navigateTo('assessment')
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
            onSkipToEnd={handleSkipToEnd}
          />
        )}
        {screen === 'results' && result && (
          <ResultsScreen
            key="results"
            result={result}
            visionStatement={visionStatement}
            partner={partner}
            guidance={guidance}
            guidanceLoading={guidanceLoading}
            guidanceError={guidanceError}
          />
        )}
        {screen === 'lexicon' && (
          <LexiconScreen
            key="lexicon"
            onBack={() => setScreen(prevScreen === 'lexicon' ? 'landing' : prevScreen)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

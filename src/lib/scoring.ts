import type { Question, CategoryResult, AssessmentResult, Sector } from '@/types/assessment'

export const CATEGORIES = [
  { id: 'financial' as const, name: 'Commercial & Financial Literacy', shortName: 'Financial' },
  { id: 'governance' as const, name: 'Governance & Procurement', shortName: 'Governance' },
  { id: 'risk' as const, name: 'Risk Understanding', shortName: 'Risk' },
  { id: 'delivery' as const, name: 'Delivery Capability', shortName: 'Delivery' },
  { id: 'community' as const, name: 'Place, Community & Social Value', shortName: 'Community' },
  { id: 'mindset' as const, name: 'Partnership Mindset & Integrity', shortName: 'Mindset' },
  { id: 'empathy' as const, name: 'Empathy & Perspective-Taking', shortName: 'Empathy' },
]

export function getCategoryLevel(score: number): 'Novice' | 'Developing' | 'Proficient' | 'Expert' {
  if (score <= 25) return 'Novice'
  if (score <= 50) return 'Developing'
  if (score <= 75) return 'Proficient'
  return 'Expert'
}

export function getTier(score: number): 'Foundational' | 'Developing' | 'Proficient' | 'Partnership-Ready' {
  if (score <= 25) return 'Foundational'
  if (score <= 50) return 'Developing'
  if (score <= 75) return 'Proficient'
  return 'Partnership-Ready'
}

export function calculateResults(answers: Record<string, number>, questions: Question[], sector: Sector): AssessmentResult {
  const categoryResults: CategoryResult[] = CATEGORIES.map(cat => {
    const catQuestions = questions.filter(q => q.category === cat.id)
    if (catQuestions.length === 0) return {
      id: cat.id, name: cat.name, shortName: cat.shortName,
      score: 0, level: 'Novice' as const, isStrength: false, isGap: false
    }
    const sumAnswers = catQuestions.reduce((sum, q) => sum + (answers[q.id] || 1), 0)
    const minPossible = catQuestions.length * 1
    const maxPossible = catQuestions.length * 4
    const score = Math.round(((sumAnswers - minPossible) / (maxPossible - minPossible)) * 100)
    return {
      id: cat.id, name: cat.name, shortName: cat.shortName,
      score, level: getCategoryLevel(score), isStrength: false, isGap: false
    }
  })

  // Mark top 2 as strengths, bottom 3 as gaps (aligns with 3-item guidance section)
  const sorted = [...categoryResults].sort((a, b) => b.score - a.score)
  sorted.slice(0, 2).forEach(r => { const c = categoryResults.find(x => x.id === r.id); if (c) c.isStrength = true })
  sorted.slice(-3).forEach(r => { const c = categoryResults.find(x => x.id === r.id); if (c) c.isGap = true })

  const overallScore = Math.round(categoryResults.reduce((s, r) => s + r.score, 0) / categoryResults.length)

  return { sector, overallScore, tier: getTier(overallScore), categoryResults, answers }
}

// Seeded Fisher-Yates shuffle for deterministic option ordering
export function shuffleOptions<T>(arr: T[], seed: number): T[] {
  const a = [...arr]
  let s = seed
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    const j = Math.abs(s) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

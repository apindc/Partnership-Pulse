export type Sector = 'public' | 'private'

export type CategoryId = 'financial' | 'governance' | 'risk' | 'delivery' | 'community' | 'mindset' | 'empathy'

export type Screen = 'landing' | 'sector' | 'onboarding' | 'vision' | 'assessment' | 'results' | 'lexicon'

export interface UserInfo {
  firstName: string
  email: string
  organisation: string
  role: string
  partnershipCode: string
}

export interface Question {
  id: string
  category: CategoryId
  text: string
  options: { value: 1 | 2 | 3 | 4; text: string }[]
}

export interface CategoryResult {
  id: CategoryId
  name: string
  shortName: string
  score: number  // 0-100%
  level: 'Novice' | 'Developing' | 'Proficient' | 'Expert'
  isStrength: boolean
  isGap: boolean
}

export interface AssessmentResult {
  sector: Sector
  overallScore: number  // 0-100%
  tier: 'Foundational' | 'Developing' | 'Proficient' | 'Partnership-Ready'
  categoryResults: CategoryResult[]
  answers: Record<string, number>
}

// Compact summary shared via URL for the Combined Partnership Score
export interface PartnerSummary {
  sector: Sector
  overallScore: number
  tier: string
  categoryResults: Pick<CategoryResult, 'id' | 'shortName' | 'name' | 'score'>[]
}

export interface GuidanceItem {
  category: string
  score: number
  headline: string
  explanation: string
  example: string
  actions: string[]
}

import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

// ── T3-A: IP-based rate limiting ─────────────────────────────────────────────
// Note: in-memory store — resets per serverless cold start, but effective
// against casual abuse on a single warm instance.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60_000

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }
  if (entry.count >= RATE_LIMIT) return true
  entry.count++
  return false
}

// ── T3-B: Static system prompt (cached) ──────────────────────────────────────
const SYSTEM_PROMPT = `You are an expert advisor in UK public-private partnerships for real estate development, with 25+ years of experience across both sectors. You have deep knowledge of the planning system, public sector governance, development finance, and the cultural differences that cause partnerships to succeed or fail.

When asked for guidance, respond only with valid JSON matching exactly the schema provided in the user message. Do not include markdown code fences, explanatory text, or any content outside the JSON object.`

export async function POST(req: NextRequest) {
  // T3-D: Check API key presence before doing anything else
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY is not set')
    return NextResponse.json({ error: 'Guidance service not configured' }, { status: 500 })
  }

  // T3-A: Rate limit by IP
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment before trying again.' },
      { status: 429 }
    )
  }

  try {
    const { sector, categoryResults, overallScore, tier, visionStatement } = await req.json()

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const otherSector = sector === 'public' ? 'private sector' : 'public sector'

    // Bottom 3 categories
    const gaps = [...categoryResults]
      .sort((a: { score: number }, b: { score: number }) => a.score - b.score)
      .slice(0, 3)

    const prompt = `A ${sector} sector professional has completed the Partnership Pulse readiness assessment.
Overall score: ${overallScore}% (${tier})
Their vision for the partnership: "${visionStatement || 'Not provided'}"

Their three lowest-scoring areas:
${gaps.map((g: { name: string; score: number }) => `- ${g.name}: ${g.score}%`).join('\n')}

Write personalised, practical guidance for each of these three areas. For each:
1. In 2–3 sentences: what does this gap mean in practice for a ${sector} sector professional working with a ${otherSector} partner?
2. A specific example of how this gap typically causes friction in a UK PPP
3. Two to three concrete actions they can take to build their understanding

Tone: warm, professional, non-judgemental. This person is an expert in their field — they simply haven't had reason to learn the other sector's world yet. Frame as professional development, not remediation.

Respond as valid JSON only:
{
  "guidance": [
    {
      "category": "category name",
      "score": 0,
      "headline": "one sentence summarising the opportunity",
      "explanation": "2-3 sentences on what this gap means in practice",
      "example": "a specific real-world example of how this gap causes friction",
      "actions": ["action 1", "action 2", "action 3"]
    }
  ]
}`

    // T3-B: System prompt with cache_control so the static expert framing is
    // processed once per 5-minute cache TTL, not on every request.
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [{ role: 'user', content: prompt }],
    })

    const raw = message.content[0].type === 'text' ? message.content[0].text : ''
    // Strip markdown code fences if present
    const text = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim()
    const parsed = JSON.parse(text)
    return NextResponse.json(parsed)
  } catch (err) {
    console.error('Guidance API error:', err)
    return NextResponse.json({ error: 'Failed to generate guidance' }, { status: 500 })
  }
}

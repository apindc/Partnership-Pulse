import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { sector, categoryResults, overallScore, tier, visionStatement } = await req.json()

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const otherSector = sector === 'public' ? 'private sector' : 'public sector'

    // Bottom 3 categories
    const gaps = [...categoryResults]
      .sort((a: { score: number }, b: { score: number }) => a.score - b.score)
      .slice(0, 3)

    const prompt = `You are an expert advisor in UK public-private partnerships for real estate development, with 25+ years of experience.

A ${sector} sector professional has completed the Partnership Pulse readiness assessment.
Overall score: ${overallScore}% (${tier})
Their vision for the partnership: "${visionStatement || 'Not provided'}"

Their three lowest-scoring areas:
${gaps.map((g: { name: string; score: number }) => `- ${g.name}: ${g.score}%`).join('\n')}

Write personalised, practical guidance for each of these three areas. For each:
1. In 2–3 sentences: what does this gap mean in practice for a ${sector} sector professional working with a ${otherSector} partner?
2. A specific example of how this gap typically causes friction in a UK PPP
3. Two to three concrete actions they can take to build their understanding

Tone: warm, professional, non-judgemental. This person is an expert in their field — they simply haven't had reason to learn the other sector's world yet. Frame as professional development, not remediation.

Respond as valid JSON only, no markdown:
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

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    })

    const raw = message.content[0].type === 'text' ? message.content[0].text : ''
    // Strip markdown code fences if Claude wrapped the JSON (e.g. ```json ... ```)
    const text = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim()
    const parsed = JSON.parse(text)
    return NextResponse.json(parsed)
  } catch (err) {
    console.error('Guidance API error:', err)
    return NextResponse.json({ error: 'Failed to generate guidance' }, { status: 500 })
  }
}

import { query } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const {
      firstName,
      organisation,
      role,
      sector,
      visionStatement,
      overallScore,
      tier,
      categoryResults,
      answers,
    } = await req.json()

    if (!sector || overallScore === undefined || !tier) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const rows = await query<{ id: number; created_at: string }>(
      `INSERT INTO assessment_responses
         (first_name, organisation, role, sector, vision_statement,
          overall_score, tier, category_results, answers)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, created_at`,
      [
        firstName ?? null,
        organisation ?? null,
        role ?? null,
        sector,
        visionStatement ?? null,
        overallScore,
        tier,
        JSON.stringify(categoryResults),
        JSON.stringify(answers),
      ]
    )

    return NextResponse.json({ ok: true, id: rows[0].id })
  } catch (err) {
    console.error('save-response error:', err)
    return NextResponse.json({ error: 'Failed to save response' }, { status: 500 })
  }
}

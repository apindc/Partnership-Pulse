import { query } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS assessment_responses (
        id               SERIAL PRIMARY KEY,
        created_at       TIMESTAMPTZ DEFAULT NOW(),
        first_name       TEXT,
        organisation     TEXT,
        role             TEXT,
        sector           TEXT NOT NULL,
        vision_statement TEXT,
        overall_score    INTEGER NOT NULL,
        tier             TEXT NOT NULL,
        category_results JSONB NOT NULL,
        answers          JSONB NOT NULL
      )
    `)
    return NextResponse.json({ ok: true, message: 'Table ready' })
  } catch (err) {
    console.error('setup-db error:', err)
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 })
  }
}

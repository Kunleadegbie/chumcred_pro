import { NextRequest, NextResponse } from 'next/server'
import { readDb, writeDb } from '@/lib/fsdb'
import { v4 as uuid } from 'uuid'
export async function GET(){ const db = await readDb(); return NextResponse.json(db.courses) }
export async function POST(req: NextRequest){
  const { title, summary } = await req.json()
  if(!title) return NextResponse.json({error:'title required'}, {status:400})
  const db = await readDb()
  const course = { id: uuid(), title, summary: summary || '' }
  db.courses.push(course); await writeDb(db); return NextResponse.json(course, {status:201})
}

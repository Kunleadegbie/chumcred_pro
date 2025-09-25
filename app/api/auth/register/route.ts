import { NextRequest, NextResponse } from 'next/server'
import { readDb, writeDb } from '@/lib/fsdb'
import { v4 as uuid } from 'uuid'
import bcrypt from 'bcryptjs'
export async function POST(req: NextRequest){
  const { email, password } = await req.json()
  if(!email || !password) return NextResponse.json({error:'email/password required'}, {status:400})
  const db = await readDb()
  if(db.users.find((u:any)=>u.email===email)) return NextResponse.json({error:'user exists'}, {status:409})
  const user = { id: uuid(), email, passwordHash: bcrypt.hashSync(password, 8) }
  db.users.push(user); await writeDb(db); return NextResponse.json({ ok:true, id:user.id })
}

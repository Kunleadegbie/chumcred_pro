import { NextRequest, NextResponse } from 'next/server'
import { readDb } from '@/lib/fsdb'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
export async function POST(req: NextRequest){
  const { email, password } = await req.json()
  const db = await readDb()
  const user = db.users.find((u:any)=>u.email===email)
  if(!user || !bcrypt.compareSync(password, user.passwordHash)) return NextResponse.json({error:'invalid credentials'}, {status:401})
  const token = jwt.sign({ sub:user.id, email }, process.env.JWT_SECRET || 'dev-secret-key', { expiresIn:'7d' })
  return NextResponse.json({ token })
}

'use client'
import { useState } from 'react'
import { saveToken } from '@/lib/auth'

export default function Login(){
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('password')
  const [msg, setMsg] = useState<string | null>(null)

  async function submit(e:any){
    e.preventDefault()
    const r = await fetch('/api/auth/login',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email,password})})
    const j = await r.json()
    if(r.ok){ saveToken(j.token); window.location.href='/dashboard'; } else { setMsg(j.error || 'Login failed') }
  }

  return (
    <div className="container">
      <h1>Login</h1>
      <form onSubmit={submit} className="card" style={{maxWidth:480}}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:'100%',padding:10,marginBottom:8}}/>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" style={{width:'100%',padding:10,marginBottom:8}}/>
        <button className="btn" type="submit">Sign in</button>
        {msg && <p style={{color:'crimson'}}>{msg}</p>}
      </form>
    </div>
  )
}

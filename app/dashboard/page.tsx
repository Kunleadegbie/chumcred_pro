'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { signOut } from '@/lib/auth'

export default function Dashboard() {
  const [courses, setCourses] = useState<any[]>([])
  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(setCourses)
  }, [])

  return (
    <div className="container">
      <h1>Your Dashboard</h1>
      <button onClick={signOut} className="btn" style={{background:'#334155', marginBottom:12}}>Sign out</button>
      <div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
        {courses.map(c => (
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <p>{c.summary}</p>
            <Link className="btn" href={`/player/${c.id}`}>Start</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

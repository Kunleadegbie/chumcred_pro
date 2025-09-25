'use client'
import { useEffect, useState } from 'react'

export default function Admin(){
  const [courses, setCourses] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')

  async function load(){ const r = await fetch('/api/courses'); setCourses(await r.json()) }
  useEffect(()=>{ load() },[])

  async function add(){
    const r = await fetch('/api/courses', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title, summary }) })
    if(r.ok){ setTitle(''); setSummary(''); load() }
  }

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <div className="card" style={{maxWidth:560}}>
        <h3>Add Course</h3>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Course title" style={{width:'100%',padding:10,marginBottom:8}}/>
        <textarea value={summary} onChange={e=>setSummary(e.target.value)} placeholder="Short summary" style={{width:'100%',padding:10,marginBottom:8}}/>
        <button className="btn" onClick={add}>Save</button>
      </div>
      <h3 style={{marginTop:20}}>Courses</h3>
      <div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
        {courses.map(c=>(<div key={c.id} className="card"><h4>{c.title}</h4><p>{c.summary}</p></div>))}
      </div>
    </div>
  )
}

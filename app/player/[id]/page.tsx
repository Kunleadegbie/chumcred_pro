'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

export default function Player(){
  const params = useParams() as { id: string }
  const [course, setCourse] = useState<any|null>(null)
  const [score, setScore] = useState<number|null>(null)

  useEffect(()=>{
    fetch('/api/courses').then(r=>r.json()).then((all:any[])=>{
      setCourse(all.find(c=>c.id===params.id))
    })
  },[params.id])

  async function downloadCert(){
    if(!course) return
    const pdf = await PDFDocument.create()
    const page = pdf.addPage([600, 400])
    const font = await pdf.embedFont(StandardFonts.HelveticaBold)
    page.drawText('Certificate of Completion', { x: 150, y: 300, size: 20, font, color: rgb(0.12,0.29,0.49)})
    page.drawText(`This certifies completion of: ${course.title}`, { x: 80, y: 250, size: 12 })
    page.drawText(`Score: ${score ?? 0}%`, { x: 80, y: 230, size: 12 })
    const bytes = await pdf.save()
    const blob = new Blob([bytes], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = `certificate_${course.id}.pdf`; a.click()
    URL.revokeObjectURL(url)
  }

  if(!course) return <div className="container"><p>Loading...</p></div>
  return (
    <div className="container">
      <h1>{course.title}</h1>
      <div className="card">
        <p>{course.summary}</p>
        <ol>
          <li>Watch the lesson (placeholder)</li>
          <li>Answer the quiz</li>
        </ol>
        <Quiz onDone={(s:number)=>setScore(s)} />
        {score !== null && <button className="btn" onClick={downloadCert}>Download Certificate (PDF)</button>}
      </div>
    </div>
  )
}

function Quiz({ onDone }:{ onDone:(n:number)=>void }){
  const [answers, setAnswers] = useState<{[k:string]:string}>({})
  const q = [
    {id:'q1', text:'AI stands for?', options:['Artificial Intelligence','Automated Internet','Awesome Idea'], correct:'Artificial Intelligence'},
    {id:'q2', text:'A good prompt should be…', options:['Vague','Specific and contextual','Random'], correct:'Specific and contextual'}
  ]
  function submit(){
    const correct = q.filter(x=>answers[x.id]===x.correct).length
    onDone(Math.round((correct/q.length)*100))
  }
  return (
    <div>
      {q.map(qq=>(
        <div key={qq.id} style={{marginBottom:10}}>
          <b>{qq.text}</b>
          {qq.options.map(op=>(
            <label key={op} style={{display:'block'}}>
              <input type="radio" name={qq.id} onChange={()=>setAnswers({...answers, [qq.id]:op})}/> {op}
            </label>
          ))}
        </div>
      ))}
      <button className="btn" onClick={submit}>Submit Quiz</button>
    </div>
  )
}

import Link from 'next/link'

export default function Page(){
  return (
    <div className="container">
      <h1>Chumcred Pro</h1>
      <p>AI-powered upskilling for professionals. Personalized micro-courses, quizzes, and certificates.</p>
      <div className="grid grid-2">
        <div className="card"><h3>Get Started</h3><p>Login and access your dashboard.</p><Link className="btn" href="/login">Login</Link></div>
        <div className="card"><h3>Admin</h3><p>Upload courses, track completions.</p><Link className="btn" href="/admin">Admin Dashboard</Link></div>
      </div>
      <div style={{marginTop:16}}><Link className="btn" href="/pricing">Pricing</Link></div>
    </div>
  )
}

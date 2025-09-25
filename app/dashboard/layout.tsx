'use client'
import { isAuthed } from '@/lib/auth'
import { useEffect, useState } from 'react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    if (isAuthed()) setOk(true)
    else window.location.href = '/login'
  }, [])
  if (!ok) return null
  return <>{children}</>
}



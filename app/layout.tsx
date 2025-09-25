import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Chumcred Pro', description: 'AI-powered professional upskilling' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>)
}

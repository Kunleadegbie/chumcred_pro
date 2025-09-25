import { promises as fs } from 'fs'
import path from 'path'
const dbPath = path.join(process.cwd(), 'data', 'db.json')
export async function readDb(){ try{ const raw = await fs.readFile(dbPath,'utf-8'); return JSON.parse(raw)} catch{ return { users:[], courses:[], completions:[] } } }
export async function writeDb(data:any){ await fs.writeFile(dbPath, JSON.stringify(data,null,2), 'utf-8') }

export function saveToken(t:string){ localStorage.setItem('token', t) }
export function getToken(){ return typeof window==='undefined'? null : localStorage.getItem('token') }
export function isAuthed(){ return !!getToken() }
export function signOut(){ localStorage.removeItem('token'); window.location.href='/' }

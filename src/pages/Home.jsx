import { useEffect, useState } from 'react'
import { signOut } from 'firebase/auth'
import { auth, db } from '../firebase'
import { doc, getDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext.jsx'


export default function Home() {
const { user } = useAuth()
const [profile, setProfile] = useState(null)
useEffect(() => {
async function load() {
if (!user) return
const snap = await getDoc(doc(db, 'users', user.uid))
setProfile(snap.exists() ? snap.data() : null)
}
load()
}, [user])
return (
<div className="container">
<div className="card">
<h1>Welcome</h1>
<p>{profile?.firstName ? `Hello, ${profile.firstName}` : user?.email}</p>
<button onClick={() => signOut(auth)}>Sign Out</button>
</div>
</div>
)
}
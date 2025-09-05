import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

export default function Register() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const pretty = (code) => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'That email is already registered.'
      case 'auth/invalid-email':
        return 'Enter a valid email address.'
      case 'auth/missing-password':
        return 'Please enter a password.'
      case 'auth/weak-password':
        return 'Password must be at least 6 characters.'
      case 'auth/operation-not-allowed':
        return 'Email/Password sign-up is disabled in this project.'
      default:
        return 'Registration failed. Please try again.'
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const em = email.trim()
      const pw = password

      const cred = await createUserWithEmailAndPassword(auth, em, pw)

      if (firstName || lastName) {
        await updateProfile(cred.user, { displayName: `${firstName} ${lastName}`.trim() })
      }

      await setDoc(doc(db, 'users', cred.user.uid), {
        firstName,
        lastName,
        email: cred.user.email,
        createdAt: serverTimestamp()
      })

      
      setSuccess('Account created successfully! Redirecting to login...')
      setTimeout(() => navigate('/login', { replace: true }), 2000)
    } catch (err) {
      console.error('Register error:', err.code, err.message)
      setError(pretty(err.code))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Create Account</h1>
        <form onSubmit={handleSubmit} autoComplete="on">
          <label>First name</label>
          <input value={firstName} onChange={e => setFirstName(e.target.value)} required />
          <label>Last name</label>
          <input value={lastName} onChange={e => setLastName(e.target.value)} required />
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required />
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" minLength={6} required />
          
          {error && <p className="error">{error}</p>}
          {success && <p style={{ color: 'lightgreen', marginTop: '0.5rem' }}>{success}</p>} {/* ✅ Success message */}
          
          <button type="submit" disabled={loading}>{loading ? 'Creating…' : 'Sign Up'}</button>
        </form>
        <p className="muted">Already registered? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

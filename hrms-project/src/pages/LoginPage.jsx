import { useState } from 'react'
import logo from '../assets/eminencelogo.png'

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('admin@eminence.com')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email || !password) {
      setError('Please enter your email and password.')
      return
    }

    const role = email.toLowerCase().includes('admin') ? 'admin' : 'employee'
    onLogin({
      name: role === 'admin' ? 'Maria Santos' : 'John dela Cruz',
      role,
      department: role === 'admin' ? 'Administration' : 'Operations',
      position: role === 'admin' ? 'HR Administrator' : 'Senior Associate',
      employeeId: role === 'admin' ? 'ADM-001' : 'EMP-042',
    })
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logoContainer}>
          <img src={logo} alt="Eminence" style={styles.logoImage} />
        </div>
        <h1 style={styles.title}>Eminence HRMS</h1>
        <p style={styles.subtitle}>Sign in to continue</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} placeholder="Email" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} placeholder="Password" />
          {error ? <p style={styles.error}>{error}</p> : null}
          <button type="submit" style={styles.button}>Sign in</button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #9E1094 0%, #820A78 50%, #4E0649 100%)', padding: 24 },
  card: { width: '100%', maxWidth: 420, background: '#fff', borderRadius: 3, padding: 24, boxShadow: '0 10px 40px rgba(0,0,0,0.15)' },
  logoContainer: { display: 'flex', justifyContent: 'center', marginBottom: 16 },
  logoImage: { width: 56, height: 56, borderRadius: 3 },
  title: { margin: 0, fontSize: 24, color: '#820A78', fontWeight: 800, textAlign: 'center' },
  subtitle: { margin: '8px 0 20px', color: '#6b7280', textAlign: 'center', fontSize: 14 },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  input: { padding: '12px 14px', borderRadius: 3, border: '1px solid #d1d5db', fontSize: 14 },
  button: { padding: '12px 14px', borderRadius: 3, border: 'none', background: 'linear-gradient(135deg, #9E1094 0%, #820A78 100%)', color: '#fff', cursor: 'pointer', fontWeight: 600 },
  error: { margin: 0, color: '#b91c1c', fontSize: 13 },
}

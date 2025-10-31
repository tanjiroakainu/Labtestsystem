import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    setLoading(true)
    const success = await register(email, password, name)
    if (success) {
      navigate('/')
    } else {
      setError('This email is already registered. Please use a different email or sign in.')
      setLoading(false)
    }
  }

  return (
    <div className="fade-in" style={{ maxWidth: '480px', margin: '0 auto', padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✨</div>
        <h2 className="heading-2">Create Your Account</h2>
        <p className="muted" style={{ fontSize: '1rem', marginTop: '0.5rem' }}>
          Join our platform and start managing your lab appointments today
        </p>
      </div>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{
          marginBottom: '1.5rem',
          padding: '1rem',
          background: 'rgba(6, 182, 212, 0.1)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          borderRadius: '12px'
        }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--secondary)', margin: 0 }}>
            <strong>Note:</strong> Only clients can register. Administrators use predefined credentials to access the admin panel.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              color: 'var(--text-secondary)',
              fontWeight: 500,
              fontSize: '0.9rem'
            }}>
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input"
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              color: 'var(--text-secondary)',
              fontWeight: 500,
              fontSize: '0.9rem'
            }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input"
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              color: 'var(--text-secondary)',
              fontWeight: 500,
              fontSize: '0.9rem'
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="input"
              style={{ width: '100%' }}
            />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Password must be at least 6 characters long
            </p>
          </div>

          {error && (
            <div style={{
              padding: '0.875rem',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '12px',
              color: 'var(--error)',
              fontSize: '0.9rem'
            }}>
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="button" 
            style={{ width: '100%', marginTop: '0.5rem' }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
      </div>

      <div className="row" style={{ justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
        <button 
          className="button button-secondary" 
          onClick={() => navigate('/')}
          style={{ padding: '0.75rem 1.5rem' }}
        >
          ← Back to Home
        </button>
        <button 
          className="button button-secondary" 
          onClick={() => navigate('/login')}
          style={{ padding: '0.75rem 1.5rem' }}
        >
          Sign In
        </button>
      </div>

      <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>
        <span className="muted">Already have an account? </span>
        <a 
          href="/login" 
          onClick={(e) => { e.preventDefault(); navigate('/login') }}
          style={{ color: 'var(--primary-light)', fontWeight: 500 }}
        >
          Sign In
        </a>
      </p>
    </div>
  )
}

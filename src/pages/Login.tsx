import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    const success = await login(email, password)
    if (success) {
      const user = JSON.parse(localStorage.getItem('auth_user') || '{}')
      if (user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } else {
      setError('Invalid email or password. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="fade-in" style={{ maxWidth: '480px', margin: '0 auto', padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🔐</div>
        <h2 className="heading-2">Welcome Back</h2>
        <p className="muted" style={{ fontSize: '1rem', marginTop: '0.5rem' }}>
          Sign in to access your account and manage your appointments
        </p>
      </div>

      <div className="card" style={{ padding: '2.5rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input"
              style={{ width: '100%' }}
            />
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
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          background: 'rgba(37, 99, 235, 0.05)', 
          borderRadius: '12px',
          border: '1px solid var(--border)'
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            <strong style={{ color: 'var(--text-secondary)' }}>Admin Access:</strong>
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Email: <code style={{ background: 'rgba(0,0,0,0.2)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>admin@gmail.com</code>
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Password: <code style={{ background: 'rgba(0,0,0,0.2)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>admin123</code>
          </p>
        </div>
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
          onClick={() => navigate('/register')}
          style={{ padding: '0.75rem 1.5rem' }}
        >
          Create Account
        </button>
      </div>

      <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>
        <span className="muted">Don't have an account? </span>
        <a 
          href="/register" 
          onClick={(e) => { e.preventDefault(); navigate('/register') }}
          style={{ color: 'var(--primary-light)', fontWeight: 500 }}
        >
          Register as Client
        </a>
      </p>
    </div>
  )
}

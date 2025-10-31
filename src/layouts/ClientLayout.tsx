import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export function ClientLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path: string) => location.pathname === path

  return (
    <div>
      <div className="card" style={{ 
        marginBottom: '2rem', 
        padding: '1rem',
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 auto' }}>
            <div style={{ fontSize: '1.5rem' }}>👤</div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1.25rem', wordBreak: 'break-word' }}>Client Portal</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.75rem', wordBreak: 'break-word' }}>Manage your appointments</p>
            </div>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <div className="desktop-only" style={{ marginTop: '1rem' }}>
          <div className="nav" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Link 
              to="/" 
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/') ? 600 : 500,
                background: isActive('/') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              Home
            </Link>
            <Link 
              to="/client/book"
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/client/book') ? 600 : 500,
                background: isActive('/client/book') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/client/book') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/client/book') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              Book Appointment
            </Link>
            <Link 
              to="/client/appointments"
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/client/appointments') ? 600 : 500,
                background: isActive('/client/appointments') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/client/appointments') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/client/appointments') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              My Appointments
            </Link>
            <div style={{
              padding: '0.5rem 0.75rem',
              background: 'rgba(37, 99, 235, 0.1)',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              fontSize: '0.75rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '200px'
            }}>
              <span style={{ color: 'var(--text-secondary)' }}>{user?.email}</span>
            </div>
            <button 
              className="button button-secondary" 
              onClick={logout}
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem', whiteSpace: 'nowrap' }}
            >
              Logout
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="mobile-only" style={{ marginTop: '1rem' }}>
          <button
            className="button button-secondary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ 
              padding: '0.75rem 1rem', 
              fontSize: '0.875rem',
              width: '100%',
              marginBottom: mobileMenuOpen ? '0.5rem' : '0'
            }}
          >
            {mobileMenuOpen ? '✕ Close Menu' : '☰ Menu'}
          </button>
          
          {mobileMenuOpen && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/') ? 600 : 500,
                  background: isActive('/') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                Home
              </Link>
              <Link 
                to="/client/book"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/client/book') ? 600 : 500,
                  background: isActive('/client/book') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/client/book') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/client/book') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                Book Appointment
              </Link>
              <Link 
                to="/client/appointments"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/client/appointments') ? 600 : 500,
                  background: isActive('/client/appointments') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/client/appointments') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/client/appointments') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                My Appointments
              </Link>
              <div style={{
                padding: '0.75rem 1rem',
                background: 'rgba(37, 99, 235, 0.1)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                textAlign: 'center',
                wordBreak: 'break-all'
              }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{user?.email}</span>
              </div>
              <button 
                className="button button-secondary" 
                onClick={logout}
                style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', width: '100%' }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
      <Outlet />
    </div>
  )
}

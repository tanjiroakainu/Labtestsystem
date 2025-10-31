import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export function AdminLayout() {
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
            <div style={{ fontSize: '1.5rem' }}>⚙️</div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1.25rem', wordBreak: 'break-word' }}>Admin Panel</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.75rem', wordBreak: 'break-word' }}>Laboratory Management</p>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <button
            className="button button-secondary mobile-only"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ 
              padding: '0.5rem', 
              fontSize: '1.5rem',
              minWidth: '44px',
              width: '44px',
              height: '44px'
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {/* Desktop Navigation */}
        <div className="desktop-only" style={{ marginTop: '1rem' }}>
          <div className="nav" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Link 
              to="/admin" 
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/admin') ? 600 : 500,
                background: isActive('/admin') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/admin') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/admin') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              Dashboard
            </Link>
            <Link 
              to="/admin/appointments"
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/admin/appointments') ? 600 : 500,
                background: isActive('/admin/appointments') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/admin/appointments') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/admin/appointments') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              Appointments
            </Link>
            <Link 
              to="/admin/categories"
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/admin/categories') ? 600 : 500,
                background: isActive('/admin/categories') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/admin/categories') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/admin/categories') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              Categories
            </Link>
            <Link 
              to="/admin/posts"
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                fontWeight: isActive('/admin/posts') ? 600 : 500,
                background: isActive('/admin/posts') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                color: isActive('/admin/posts') ? 'var(--primary-light)' : 'var(--text-secondary)',
                border: isActive('/admin/posts') ? '1px solid var(--primary-light)' : '1px solid transparent',
                fontSize: '0.875rem'
              }}
            >
              Posts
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
        {mobileMenuOpen && (
          <div className="mobile-only" style={{ 
            marginTop: '1rem'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link 
                to="/admin" 
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/admin') ? 600 : 500,
                  background: isActive('/admin') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/admin') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/admin') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                Dashboard
              </Link>
              <Link 
                to="/admin/appointments"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/admin/appointments') ? 600 : 500,
                  background: isActive('/admin/appointments') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/admin/appointments') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/admin/appointments') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                Appointments
              </Link>
              <Link 
                to="/admin/categories"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/admin/categories') ? 600 : 500,
                  background: isActive('/admin/categories') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/admin/categories') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/admin/categories') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                Categories
              </Link>
              <Link 
                to="/admin/posts"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontWeight: isActive('/admin/posts') ? 600 : 500,
                  background: isActive('/admin/posts') ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                  color: isActive('/admin/posts') ? 'var(--primary-light)' : 'var(--text-secondary)',
                  border: isActive('/admin/posts') ? '1px solid var(--primary-light)' : '1px solid transparent',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                Posts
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
          </div>
        )}
      </div>
      <Outlet />
    </div>
  )
}

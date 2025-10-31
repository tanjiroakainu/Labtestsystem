export function Footer() {
  return (
    <footer style={{
      marginTop: '4rem',
      padding: '2rem 1rem',
      textAlign: 'center',
      borderTop: '1px solid var(--border)',
      background: 'rgba(15, 23, 42, 0.5)',
      borderRadius: '16px 16px 0 0'
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        alignItems: 'center'
      }}>
        <p style={{ 
          margin: 0, 
          color: 'var(--text-muted)', 
          fontSize: '0.9rem',
          lineHeight: 1.6
        }}>
          Lab Test Appointment System
        </p>
        <p style={{ 
          margin: 0, 
          color: 'var(--text-secondary)', 
          fontSize: '0.85rem'
        }}>
          Developed by <strong style={{ color: 'var(--primary-light)' }}>Raminder Jangao</strong> - Fullstack Developer
        </p>
        <p style={{ 
          margin: 0, 
          color: 'var(--text-muted)', 
          fontSize: '0.75rem'
        }}>
          © {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </footer>
  )
}


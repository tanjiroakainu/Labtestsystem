export function AdminDashboard() {
  const stats = [
    { label: 'Pending Approvals', value: 2, icon: '⏳', color: 'var(--warning)' },
    { label: 'Scheduled Today', value: 14, icon: '📅', color: 'var(--primary-light)' },
    { label: 'Completed Today', value: 7, icon: '✅', color: 'var(--success)' },
    { label: 'Total Patients', value: 142, icon: '👥', color: 'var(--secondary)' },
  ]

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h2 className="heading-2">Admin Dashboard</h2>
        <p className="text-large" style={{ maxWidth: '600px' }}>
          Overview of today's lab test appointments and system activity.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div style={{ 
              fontSize: '2.5rem', 
              marginBottom: '0.75rem',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
            }}>
              {stat.icon}
            </div>
            <div className="stat-number" style={{ marginBottom: '0.5rem' }}>
              {stat.value}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '1.5rem'
      }}>
        <div className="card">
          <h3 className="heading-3" style={{ marginBottom: '1rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button className="button" style={{ width: '100%' }} onClick={() => window.location.href = '/admin/appointments'}>
              Manage Appointments
            </button>
            <button className="button button-secondary" style={{ width: '100%' }}>
              View Reports
            </button>
            <button className="button button-secondary" style={{ width: '100%' }}>
              System Settings
            </button>
          </div>
        </div>

        <div className="card">
          <h3 className="heading-3" style={{ marginBottom: '1rem' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ 
              padding: '0.75rem', 
              background: 'rgba(37, 99, 235, 0.05)', 
              borderRadius: '8px',
              border: '1px solid var(--border)'
            }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>New appointment request</strong>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                2 minutes ago
              </div>
            </div>
            <div style={{ 
              padding: '0.75rem', 
              background: 'rgba(37, 99, 235, 0.05)', 
              borderRadius: '8px',
              border: '1px solid var(--border)'
            }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Appointment completed</strong>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                15 minutes ago
              </div>
            </div>
            <div style={{ 
              padding: '0.75rem', 
              background: 'rgba(37, 99, 235, 0.05)', 
              borderRadius: '8px',
              border: '1px solid var(--border)'
            }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>System backup completed</strong>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                1 hour ago
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

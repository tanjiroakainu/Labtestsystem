import { useAppointments } from '@/context/AppointmentContext'

export function AdminAppointments() {
  const { appointments, updateAppointment, deleteAppointment } = useAppointments()

  const handleStatusChange = (id: string, newStatus: 'requested' | 'scheduled' | 'completed' | 'cancelled') => {
    updateAppointment(id, { status: newStatus })
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      deleteAppointment(id)
    }
  }

  const scheduledCount = appointments.filter(a => a.status === 'scheduled').length
  const completedCount = appointments.filter(a => a.status === 'completed').length
  const requestedCount = appointments.filter(a => a.status === 'requested').length

  return (
    <div className="fade-in">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 className="heading-2">Manage Appointments</h2>
          <p className="text-large" style={{ maxWidth: '600px' }}>
            View and manage all lab test appointments in the system. All changes are saved automatically to localStorage.
          </p>
        </div>
        <div className="row">
          <button className="button button-secondary">
            Export Data
          </button>
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        {appointments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📅</div>
            <h3 className="heading-3">No Appointments Yet</h3>
            <p className="muted">No appointments have been created yet.</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Patient Name</th>
                <th>Category</th>
                <th>Test Type</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id}>
                  <td data-label="Appointment ID" style={{ fontFamily: 'monospace', fontWeight: 600 }}>{a.id}</td>
                  <td data-label="Patient Name" style={{ fontWeight: 500 }}>{a.patientName}</td>
                  <td data-label="Category">{a.categoryName}</td>
                  <td data-label="Test Type">{a.test}</td>
                  <td data-label="Date & Time">{new Date(a.date).toLocaleString('en-US', { 
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</td>
                  <td data-label="Status">
                    <select
                      value={a.status}
                      onChange={(e) => handleStatusChange(a.id, e.target.value as any)}
                      style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        width: '100%',
                        maxWidth: '150px'
                      }}
                    >
                      <option value="requested">Pending</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td data-label="Actions">
                    <div className="row" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
                      <button 
                        className="button button-secondary" 
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', flex: '1 1 auto', minWidth: '80px' }}
                        onClick={() => alert(`View details for ${a.id}`)}
                      >
                        View
                      </button>
                      <button 
                        className="button button-secondary" 
                        style={{ 
                          padding: '0.4rem 0.8rem', 
                          fontSize: '0.85rem',
                          background: 'rgba(239, 68, 68, 0.1)',
                          borderColor: 'rgba(239, 68, 68, 0.3)',
                          color: 'var(--error)',
                          flex: '1 1 auto',
                          minWidth: '80px'
                        }}
                        onClick={() => handleDelete(a.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ 
        marginTop: '2rem', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem'
      }}>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '2rem' }}>{appointments.length}</div>
          <div className="stat-label">Total Appointments</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '2rem', color: 'var(--warning)' }}>{requestedCount}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '2rem', color: 'var(--primary-light)' }}>{scheduledCount}</div>
          <div className="stat-label">Scheduled</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '2rem', color: 'var(--success)' }}>{completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>
    </div>
  )
}

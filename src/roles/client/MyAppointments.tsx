import { useAppointments } from '@/context/AppointmentContext'
import { useAuth } from '@/context/AuthContext'

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return <span className="badge badge-success">Completed</span>
    case 'scheduled':
      return <span className="badge badge-info">Scheduled</span>
    case 'requested':
      return <span className="badge badge-warning">Pending</span>
    case 'cancelled':
      return <span className="badge badge-warning">Cancelled</span>
    default:
      return <span className="badge">{status}</span>
  }
}

export function ClientMyAppointments() {
  const { getClientAppointments } = useAppointments()
  const { user } = useAuth()
  const appointments = user ? getClientAppointments(user.email) : []

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h2 className="heading-2">My Appointments</h2>
        <p className="text-large" style={{ maxWidth: '600px' }}>
          View and manage all your lab test appointments in one place. All data is saved automatically.
        </p>
      </div>

      {appointments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
          <h3 className="heading-3">No Appointments Yet</h3>
          <p className="muted" style={{ marginBottom: '2rem' }}>
            You haven't booked any appointments. Get started by booking your first appointment.
          </p>
        </div>
      ) : (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Category</th>
                <th>Test Type</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id}>
                  <td data-label="Appointment ID" style={{ fontFamily: 'monospace', fontWeight: 600 }}>{a.id}</td>
                  <td data-label="Category" style={{ fontWeight: 500 }}>{a.categoryName}</td>
                  <td data-label="Test Type">{a.test}</td>
                  <td data-label="Date & Time">{new Date(a.date).toLocaleString('en-US', { 
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</td>
                  <td data-label="Status">{getStatusBadge(a.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'rgba(37, 99, 235, 0.05)', 
        borderRadius: '16px',
        border: '1px solid var(--border)'
      }}>
        <h3 className="heading-3" style={{ marginBottom: '1rem' }}>📞 Need Help?</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          If you need to reschedule or cancel an appointment, please contact us at least 24 hours in advance.
        </p>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          For any questions or concerns, please reach out to our support team.
        </p>
      </div>
    </div>
  )
}

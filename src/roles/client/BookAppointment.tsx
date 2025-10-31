import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCategories } from '@/context/CategoryContext'
import { useAppointments } from '@/context/AppointmentContext'
import { useAuth } from '@/context/AuthContext'

export function ClientBookAppointment() {
  const { categories } = useCategories()
  const { addAppointment } = useAppointments()
  const { user } = useAuth()
  const [name, setName] = useState(user?.email ? '' : '')
  const [categoryId, setCategoryId] = useState('')
  const [test, setTest] = useState('')
  const [date, setDate] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const selectedCategory = categories.find(c => c.id === categoryId)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !date || !categoryId) {
      return
    }
    
    const categoryName = selectedCategory?.name || 'Unknown'
    
    // Save to localStorage via context
    addAppointment(name, categoryId, categoryName, test || 'General Test', date)
    
    setSubmitted(true)
    setTimeout(() => {
      navigate('/client/appointments')
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="fade-in" style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✅</div>
        <h2 className="heading-2">Appointment Request Submitted!</h2>
        <p className="text-large" style={{ marginBottom: '2rem' }}>
          Your appointment request has been saved and is pending approval.
        </p>
        <button className="button" onClick={() => navigate('/client/appointments')}>
          View My Appointments
        </button>
      </div>
    )
  }

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h2 className="heading-2">Book Lab Test Appointment</h2>
        <p className="text-large" style={{ maxWidth: '600px' }}>
          Fill out the form below to request a lab test appointment. Your appointment will be saved automatically.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
          <h3 className="heading-3">No Categories Available</h3>
          <p className="muted">Please check back later. Categories are being set up by the administrator.</p>
        </div>
      ) : (
        <div className="card" style={{ maxWidth: '600px' }}>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Patient Full Name *
              </label>
              <input
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className="input"
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Test Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
                className="select"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {selectedCategory && selectedCategory.description && (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  {selectedCategory.description}
                </p>
              )}
              {selectedCategory && selectedCategory.photo && (
                <img 
                  src={selectedCategory.photo} 
                  alt={selectedCategory.name}
                  style={{ 
                    maxWidth: '200px', 
                    maxHeight: '200px',
                    borderRadius: '12px',
                    marginTop: '0.75rem',
                    border: '1px solid var(--border)'
                  }} 
                />
              )}
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Specific Test (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Complete Blood Count, Lipid Profile, etc."
                value={test}
                onChange={e => setTest(e.target.value)}
                className="input"
              />
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Specify the exact test if you have a preference
              </p>
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Preferred Date & Time *
              </label>
              <input
                type="datetime-local"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
                className="input"
                min={new Date().toISOString().slice(0, 16)}
              />
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Select your preferred appointment date and time
              </p>
            </div>

            <div style={{
              padding: '1rem',
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              borderRadius: '12px'
            }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--secondary)', margin: 0 }}>
                <strong>Note:</strong> Your appointment will be saved automatically. Please arrive 15 minutes before your scheduled appointment time. 
                For blood tests, remember to fast for 8-12 hours unless instructed otherwise.
              </p>
            </div>

            <div className="row" style={{ marginTop: '0.5rem' }}>
              <button type="submit" className="button" style={{ flex: 1 }}>
                Submit Appointment Request
              </button>
              <button 
                type="button" 
                className="button button-secondary" 
                onClick={() => navigate('/')}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

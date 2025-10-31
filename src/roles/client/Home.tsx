import { useNavigate } from 'react-router-dom'
import { useCategories } from '@/context/CategoryContext'
import { usePosts } from '@/context/PostContext'

export function ClientHome() {
  const navigate = useNavigate()
  const { categories } = useCategories()
  const { posts } = usePosts()

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h2 className="heading-2">Welcome to Your Dashboard</h2>
        <p className="text-large" style={{ maxWidth: '600px' }}>
          Manage your lab test appointments, view your history, and track your results all in one place.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div className="stat-card" onClick={() => navigate('/client/book')} style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📅</div>
          <div className="stat-number">Book</div>
          <div className="stat-label">Schedule a new appointment</div>
        </div>
        
        <div className="stat-card" onClick={() => navigate('/client/appointments')} style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📋</div>
          <div className="stat-number">View</div>
          <div className="stat-label">Check your appointments</div>
        </div>
        
        <div className="stat-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊</div>
          <div className="stat-number">Track</div>
          <div className="stat-label">Monitor your test results</div>
        </div>
      </div>

      {/* Categories Section */}
      {categories.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h2 className="heading-2" style={{ marginBottom: '1.5rem' }}>Available Test Categories</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '1.5rem'
          }}>
            {categories.map((category) => (
              <div 
                key={category.id} 
                className="feature-card"
                onClick={() => navigate('/client/book')}
                style={{ cursor: 'pointer' }}
              >
                {category.photo && (
                  <img 
                    src={category.photo} 
                    alt={category.name}
                    style={{ 
                      width: '100%', 
                      height: '180px', 
                      objectFit: 'cover',
                      borderRadius: '12px',
                      marginBottom: '1rem'
                    }} 
                  />
                )}
                <h3 className="heading-3" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                  {category.name}
                </h3>
                {category.description && (
                  <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {category.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Posts Section */}
      {posts.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h2 className="heading-2" style={{ marginBottom: '1.5rem' }}>Latest Updates & News</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {posts.slice(0, 5).map((post) => {
              const category = categories.find(c => c.id === post.categoryId)
              return (
                <div key={post.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <h3 className="heading-3" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                        {post.title}
                      </h3>
                      {category && (
                        <span className="badge badge-info" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                          {category.name}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                    {post.content.length > 300 ? `${post.content.substring(0, 300)}...` : post.content}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="card">
        <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>Quick Actions</h3>
        <div className="row" style={{ gap: '1rem' }}>
          <button className="button" onClick={() => navigate('/client/book')} style={{ flex: 1 }}>
            Book New Appointment
          </button>
          <button className="button button-secondary" onClick={() => navigate('/client/appointments')} style={{ flex: 1 }}>
            View All Appointments
          </button>
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: '16px', border: '1px solid var(--border)' }}>
        <h3 className="heading-3" style={{ marginBottom: '1rem' }}>💡 Tips</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
            ✓ Book your appointments at least 24 hours in advance
          </li>
          <li style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
            ✓ Fast for 8-12 hours before blood tests unless instructed otherwise
          </li>
          <li style={{ color: 'var(--text-secondary)' }}>
            ✓ Bring a valid ID and insurance card to your appointment
          </li>
        </ul>
      </div>
    </div>
  )
}

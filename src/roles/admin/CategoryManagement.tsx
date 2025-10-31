import { useState } from 'react'
import { useCategories } from '@/context/CategoryContext'

export function CategoryManagement() {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    if (editingId) {
      updateCategory(editingId, name, description, photo)
    } else {
      addCategory(name, description, photo)
    }

    resetForm()
  }

  const resetForm = () => {
    setName('')
    setDescription('')
    setPhoto(null)
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (category: typeof categories[0]) => {
    setName(category.name)
    setDescription(category.description)
    setPhoto(category.photo)
    setEditingId(category.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      deleteCategory(id)
    }
  }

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
          <h2 className="heading-2">Category Management</h2>
          <p className="text-large" style={{ maxWidth: '600px' }}>
            Manage test categories and appointment types. These categories will appear in the client booking system.
          </p>
        </div>
        <button 
          className="button" 
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Category
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>
            {editingId ? 'Edit Category' : 'Add New Category'}
          </h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Category Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Blood Tests, Imaging, etc."
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                Description
              </label>
              <textarea
                placeholder="Describe this category..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input"
                rows={4}
                style={{ resize: 'vertical', fontFamily: 'inherit' }}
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
                Category Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ marginBottom: '1rem' }}
              />
              {photo && (
                <div style={{ marginTop: '1rem' }}>
                  <img 
                    src={photo} 
                    alt="Preview" 
                    style={{ 
                      maxWidth: '200px', 
                      maxHeight: '200px', 
                      borderRadius: '12px',
                      border: '1px solid var(--border)'
                    }} 
                  />
                  <button 
                    type="button"
                    className="button button-secondary"
                    onClick={() => setPhoto(null)}
                    style={{ marginTop: '0.5rem', padding: '0.5rem 1rem' }}
                  >
                    Remove Photo
                  </button>
                </div>
              )}
            </div>

            <div className="row">
              <button type="submit" className="button" style={{ flex: 1 }}>
                {editingId ? 'Update Category' : 'Add Category'}
              </button>
              <button 
                type="button" 
                className="button button-secondary" 
                onClick={resetForm}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '1.5rem'
      }}>
        {categories.length === 0 ? (
          <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📁</div>
            <h3 className="heading-3">No Categories Yet</h3>
            <p className="muted">Create your first category to get started.</p>
          </div>
        ) : (
          categories.map((category) => (
            <div key={category.id} className="card" style={{ position: 'relative' }}>
              {category.photo && (
                <img 
                  src={category.photo} 
                  alt={category.name}
                  style={{ 
                    width: '100%', 
                    height: '200px', 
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
                <p className="muted" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {category.description}
                </p>
              )}
              <div className="row" style={{ marginTop: '1rem' }}>
                <button 
                  className="button button-secondary"
                  onClick={() => handleEdit(category)}
                  style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                >
                  Edit
                </button>
                <button 
                  className="button button-secondary"
                  onClick={() => handleDelete(category.id)}
                  style={{ 
                    flex: 1, 
                    padding: '0.5rem 1rem', 
                    fontSize: '0.9rem',
                    background: 'rgba(239, 68, 68, 0.1)',
                    borderColor: 'rgba(239, 68, 68, 0.3)',
                    color: 'var(--error)'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

